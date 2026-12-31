@echo off
chcp 65001 >nul
set PYTHONIOENCODING=utf-8
title HOC VIEN SOLO ARCHITECT - NOI CONG GOOGLE DRIVE & GOOGLE DOCS V3.2
cd /d "%~dp0"
echo ========================================================================
echo   HOC VIEN SOLO ARCHITECT v3.2 - KICH HOAT CAY DRIVE 8 MANG & GOOGLE DOCS
echo ========================================================================
echo.
python scripts\patch_gas_v3_hook.py
echo.
pause
