# -*- coding: utf-8 -*-
"""
FILE: INGEST_KIT/validate_raw_pack.py | CONG KIEM TOAN ATOMIC CARDS v1.0 (100% PYTHON, 0 AI)
- Kiem tra du 17 truong bat buoc, enum, taxonomy 24 Cum x 120 Nhanh con, verbatim_hard_facts >= 1.
- Tu dong gom trung toan kho cap The theo (cluster_id, sub_topic, canonical_slug),
  cong don evidence_count va hop nhat verbatim_hard_facts + source_refs.
- Cach dung: python INGEST_KIT/validate_raw_pack.py <input.json> [output_clean.json]
"""
import re
import sys
import json
from pathlib import Path

KIT_DIR = Path(__file__).resolve().parent
TAXO_PATH = KIT_DIR / "taxonomy_24_clusters.json"
CONTRACT_PATH = KIT_DIR / "SCHEMA_CONTRACT.json"

GENERIC_FLUFF = (
    "hay lam tot hon", "can chu y hon", "nen toi uu", "su dung hieu qua",
    "lam cho dep", "code cho sach"
)


def load_rules():
    taxo = json.loads(TAXO_PATH.read_text(encoding="utf-8"))
    contract = json.loads(CONTRACT_PATH.read_text(encoding="utf-8"))
    valid_subs = {}
    for cl in taxo["clusters"]:
        valid_subs[int(cl["cluster_id"])] = set(cl["sub_topics"])
    return contract, valid_subs


def validate_one(card: dict, contract: dict, valid_subs: dict) -> list:
    errs = []
    if not isinstance(card, dict):
        return ["Card phai la JSON object"]
    for f in contract["atomic_card_v1_required_fields"]:
        if f not in card:
            errs.append(f"Thieu truong '{f}'")
    if errs:
        return errs

    enums = contract["enums"]
    if card["domain"] not in enums["domain"]:
        errs.append(f"Sai domain: {card['domain']}")
    if card["card_type"] not in enums["card_type"]:
        errs.append(f"Sai card_type: {card['card_type']}")
    if card["source_kind"] not in enums["source_kind"]:
        errs.append(f"Sai source_kind: {card['source_kind']}")
    if card["authority_tier"] not in enums["authority_tier"]:
        errs.append(f"Sai authority_tier: {card['authority_tier']}")

    cid = card["cluster_id"]
    if not isinstance(cid, int) or cid not in valid_subs:
        errs.append(f"cluster_id khong hop le (1..24): {cid}")
    elif card["sub_topic"] not in valid_subs[cid]:
        errs.append(f"sub_topic '{card['sub_topic']}' khong thuoc cluster {cid}")

    if not re.match(contract["rules"]["freshness_regex"], str(card["freshness_date"])):
        errs.append(f"freshness_date sai dinh dang YYYY-MM: {card['freshness_date']}")

    cr = str(card["core_rule"] or "").strip()
    lo, hi = contract["rules"]["core_rule_len"]
    if not (lo <= len(cr) <= hi):
        errs.append(f"core_rule phai dai {lo}..{hi} ky tu (hien co {len(cr)})")

    if len(str(card["when_to_use"] or "").strip()) < contract["rules"]["when_to_use_min_len"]:
        errs.append("when_to_use qua ngan (<15 ky tu)")

    facts = [str(x).strip() for x in (card["verbatim_hard_facts"] or []) if str(x).strip()]
    if len(facts) < contract["rules"]["min_hard_facts"]:
        errs.append("verbatim_hard_facts khong duoc rong")

    refs = [str(x).strip() for x in (card["source_refs"] or []) if str(x).strip()]
    if len(refs) < contract["rules"]["min_source_refs"]:
        errs.append("source_refs khong duoc rong")

    slug = str(card["canonical_slug"] or "").strip()
    if not re.match(r"^[a-z0-9][a-z0-9\-]{2,59}$", slug):
        errs.append(f"canonical_slug khong hop le (chu thuong gach ngang <=60kt): {slug}")

    if not isinstance(card["evidence_count"], int) or card["evidence_count"] < 1:
        errs.append("evidence_count phai la so nguyen >= 1")

    return errs


def merge_cards(cards: list) -> list:
    tier_rank = {"S": 3, "A": 2, "B": 1}
    buckets = {}
    for c in cards:
        key = (c["cluster_id"], c["sub_topic"], c["canonical_slug"])
        if key not in buckets:
            buckets[key] = dict(c)
            buckets[key]["verbatim_hard_facts"] = list(dict.fromkeys(c["verbatim_hard_facts"]))
            buckets[key]["source_refs"] = list(dict.fromkeys(c["source_refs"]))
            buckets[key]["tags"] = list(dict.fromkeys(c.get("tags") or []))
            buckets[key]["supersedes"] = list(dict.fromkeys(c.get("supersedes") or []))
            continue
        cur = buckets[key]
        cur["evidence_count"] = int(cur["evidence_count"]) + int(c["evidence_count"])
        # Keep newer or higher authority core_rule
        better = (str(c["freshness_date"]) > str(cur["freshness_date"])) or (
            str(c["freshness_date"]) == str(cur["freshness_date"])
            and tier_rank.get(c["authority_tier"], 0) > tier_rank.get(cur["authority_tier"], 0)
        )
        if better:
            cur["core_rule"] = c["core_rule"]
            cur["freshness_date"] = c["freshness_date"]
            cur["authority_tier"] = c["authority_tier"]
        cur["verbatim_hard_facts"] = list(dict.fromkeys(cur["verbatim_hard_facts"] + c["verbatim_hard_facts"]))
        cur["source_refs"] = list(dict.fromkeys(cur["source_refs"] + c["source_refs"]))
        cur["tags"] = list(dict.fromkeys(cur["tags"] + (c.get("tags") or [])))[:5]
        cur["supersedes"] = list(dict.fromkeys(cur["supersedes"] + (c.get("supersedes") or [])))
    return list(buckets.values())


def validate_pack(raw_cards: list) -> dict:
    contract, valid_subs = load_rules()
    accepted, rejected = [], []
    for idx, card in enumerate(raw_cards):
        errs = validate_one(card, contract, valid_subs)
        if errs:
            rejected.append({"index": idx, "card_id": card.get("card_id", "?"), "errors": errs})
        else:
            accepted.append(card)
    merged = merge_cards(accepted)
    return {
        "ok": len(rejected) == 0,
        "input_count": len(raw_cards),
        "accepted_count": len(accepted),
        "merged_count": len(merged),
        "rejected_count": len(rejected),
        "cards": merged,
        "rejected": rejected,
    }


def main() -> int:
    if len(sys.argv) < 2:
        print("Cach dung: python INGEST_KIT/validate_raw_pack.py <input.json> [output_clean.json]")
        return 1
    in_path = Path(sys.argv[1])
    raw = json.loads(in_path.read_text(encoding="utf-8"))
    cards = raw.get("cards", raw) if isinstance(raw, dict) else raw
    report = validate_pack(cards)
    print(f"[VALIDATE] Input: {report['input_count']} | Pass: {report['accepted_count']} | Sau gom trung: {report['merged_count']} | Loi: {report['rejected_count']}")
    if report["rejected"]:
        for r in report["rejected"][:10]:
            print(f"  [REJECT #{r['index']} {r['card_id']}]: {'; '.join(r['errors'])}")
    if len(sys.argv) >= 3:
        out_path = Path(sys.argv[2])
        out_path.write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding="utf-8")
        print(f"[SAVED] {out_path}")
    return 0 if report["ok"] else 2


if __name__ == "__main__":
    raise SystemExit(main())
