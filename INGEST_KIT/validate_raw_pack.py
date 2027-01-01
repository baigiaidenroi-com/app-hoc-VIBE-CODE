# FILE: INGEST_KIT/validate_raw_pack.py | CONG KIEM TOAN 6 CHOT ATOMIC CARDS v1.0 (0 AI)
import json
import re
import sys
from pathlib import Path
from typing import Dict, List, Tuple

KIT_DIR = Path(__file__).resolve().parent
RE_DATE = re.compile(r"^20\d{2}-(0[1-9]|1[0-2])$")
RE_SLUG = re.compile(r"^[a-z0-9-]{3,60}$")


def load_contracts() -> Tuple[Dict, Dict, Dict]:
    schema = json.loads((KIT_DIR / "SCHEMA_CONTRACT.json").read_text(encoding="utf-8"))
    tax = json.loads((KIT_DIR / "taxonomy_24_clusters.json").read_text(encoding="utf-8"))
    valid_clusters = {}
    valid_subs = {}
    for c in tax["clusters"]:
        valid_clusters[c["cluster_id"]] = c
        valid_clusters[c["numeric_id"]] = c
        for st in c["sub_topics"]:
            valid_subs[st] = c["cluster_id"]
    return schema, valid_clusters, valid_subs


def validate_cards(cards: List[Dict]) -> Tuple[List[Dict], List[Dict]]:
    schema, valid_clusters, valid_subs = load_contracts()
    req_fields = schema["atomic_card_required_fields"]
    enums = schema["enums"]
    passed, rejected = [], []
    seen_keys: Dict[Tuple[str, str, str], int] = {}

    for idx, card in enumerate(cards):
        errs: List[str] = []
        if not isinstance(card, dict):
            rejected.append({"index": idx, "errors": ["Phần tử không phải JSON object"]})
            continue
        for f in req_fields:
            if f not in card:
                errs.append(f"Thiếu trường bắt buộc '{f}'")
        if card.get("domain") not in enums["domain"]:
            errs.append(f"Sai domain '{card.get('domain')}'")
        if card.get("card_type") not in enums["card_type"]:
            errs.append(f"Sai card_type '{card.get('card_type')}'")
        if card.get("source_kind") not in enums["source_kind"]:
            errs.append(f"Sai source_kind '{card.get('source_kind')}'")
        if card.get("authority_tier") not in enums["authority_tier"]:
            errs.append(f"Sai authority_tier '{card.get('authority_tier')}'")
        if card.get("cluster_id") not in valid_clusters:
            errs.append(f"Sai cluster_id '{card.get('cluster_id')}'")
        if card.get("sub_topic") not in valid_subs:
            errs.append(f"Sai sub_topic '{card.get('sub_topic')}'")
        if not RE_DATE.match(str(card.get("freshness_date") or "")):
            errs.append("freshness_date phải theo định dạng YYYY-MM")
        if not RE_SLUG.match(str(card.get("canonical_slug") or "")):
            errs.append("canonical_slug phải chữ thường không dấu 3-60 ký tự")

        core_rule = str(card.get("core_rule") or "").strip()
        if not (20 <= len(core_rule) <= 220):
            errs.append(f"core_rule phải dài 20-220 ký tự (hiện {len(core_rule)})")
        if len(str(card.get("when_to_use") or "").strip()) < 15:
            errs.append("when_to_use quá ngắn (<15 ký tự)")

        hf = card.get("verbatim_hard_facts")
        if not isinstance(hf, list) or not [x for x in hf if str(x).strip()]:
            errs.append("verbatim_hard_facts[] rỗng — bắt buộc >= 1 mục nguyên văn")
        refs = card.get("source_refs")
        if not isinstance(refs, list) or not [x for x in refs if str(x).strip()]:
            errs.append("source_refs[] rỗng — cấm thẻ không truy vết nguồn")

        if errs:
            rejected.append({"index": idx, "card_id": card.get("card_id", "?"), "errors": errs})
            continue

        # Dedup by (cluster_id, sub_topic, canonical_slug) -> merge facts, refs, evidence_count
        key = (str(card["cluster_id"]), str(card["sub_topic"]), str(card["canonical_slug"]))
        if key in seen_keys:
            prev = passed[seen_keys[key]]
            prev["evidence_count"] = int(prev.get("evidence_count", 1)) + int(card.get("evidence_count", 1))
            for f_item in hf:
                if f_item not in prev["verbatim_hard_facts"]:
                    prev["verbatim_hard_facts"].append(f_item)
            for r_item in refs:
                if r_item not in prev["source_refs"]:
                    prev["source_refs"].append(r_item)
        else:
            seen_keys[key] = len(passed)
            passed.append(card)

    return passed, rejected


def main() -> int:
    if len(sys.argv) < 2:
        sys.stdout.write("Cach dung: python INGEST_KIT/validate_raw_pack.py <duong_dan_file.json>\n")
        return 1
    p = Path(sys.argv[1])
    raw = json.loads(p.read_text(encoding="utf-8"))
    cards = raw if isinstance(raw, list) else raw.get("cards", [])
    passed, rejected = validate_cards(cards)
    sys.stdout.write(f"[VALIDATE_RAW_PACK] Input={len(cards)} | PASS(dedup)={len(passed)} | REJECT={len(rejected)}\n")
    for r in rejected[:10]:
        sys.stdout.write(f"  - REJECT #{r['index']} ({r.get('card_id','?')}): {'; '.join(r['errors'])}\n")
    return 0 if not rejected else 2


if __name__ == "__main__":
    raise SystemExit(main())
