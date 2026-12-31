@echo off
chcp 65001 >nul 2>&1
set "PYTHONUTF8=1"
set "PYTHONIOENCODING=utf-8"
cd /d "%~dp0"
title 2. CAP NHAT 1-CLICK - KHOA CHU KY + QA GATE + GIT + GAS
echo ====================================================================
echo   2. CAP NHAT 1-CLICK - KHOA CHU KY + QA GATE + GIT + GAS
echo ====================================================================
echo.
if not exist "%~dp0scripts\auto_deployer.py" goto :ERR_SCRIPT
set "PY_CMD="
where python >nul 2>&1 && set "PY_CMD=python"
if "%PY_CMD%"=="" where py >nul 2>&1 && set "PY_CMD=py -3"
if "%PY_CMD%"=="" where python3 >nul 2>&1 && set "PY_CMD=python3"
if "%PY_CMD%"=="" goto :ERR_PY

%PY_CMD% "scripts\auto_deployer.py" deploy
set "RC=%ERRORLEVEL%"
echo.
echo --------------------------------------------------------------------
if "%RC%"=="0" (
  echo [KET QUA] THANH CONG 100%% - Ma thoat: 0
) else (
  echo [KET QUA] DUNG AN TOAN / CO LOI - Ma thoat: %RC%
  echo Xem chi tiet tai thu muc: logs\hoc_vien_ops.log
)
echo --------------------------------------------------------------------
pause
exit /b %RC%

:ERR_SCRIPT
echo [LOI] Khong tim thay file scripts\auto_deployer.py! Hay giai nen day du file ZIP truoc khi chay.
pause
exit /b 1

:ERR_PY
echo [LOI] May chua cai Python 3! Hay cai Python 3 tu python.org roi chay lai.
pause
exit /b 1
