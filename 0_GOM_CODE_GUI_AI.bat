@echo off
chcp 65001 >nul
set "PYTHONUTF8=1"
set "PYTHONIOENCODING=utf-8"
cd /d "%~dp0"
title 0. GOM FULL CODE HOC VIEN GUI AI CHAT MOI (SACH RAC + CHE BI MAT + COPY CLIPBOARD)
color 0A

set PYCMD=
where py >nul 2>&1 && set PYCMD=py -3
if "%PYCMD%"=="" where python >nul 2>&1 && set PYCMD=python
if "%PYCMD%"=="" where python3 >nul 2>&1 && set PYCMD=python3
if "%PYCMD%"=="" goto NO_PY

%PYCMD% scripts\pack_for_ai_chat.py
set RC=%ERRORLEVEL%
echo.
if "%RC%"=="0" (
  echo [THANH CONG 100 PERCENT]
  echo   1. Cua so Explorer thu muc GUI_AI_CHAT_MOI dang tu dong mo.
  echo   2. Keo tha file HV_FULL_CODE_...zip vao khung chat Gemini moi.
  echo   3. Bam Ctrl + V de dan SUPER PROMPT da duoc tu dong copy san roi Gui!
  if exist "GUI_AI_CHAT_MOI" explorer "%~dp0GUI_AI_CHAT_MOI"
) else (
  echo [LOI] Dong goi that bai - Ma loi: %RC%
)
echo.
pause
exit /b %RC%

:NO_PY
echo [LOI] May chua cai Python 3! Hay cai Python 3 roi chay lai.
pause
exit /b 1
