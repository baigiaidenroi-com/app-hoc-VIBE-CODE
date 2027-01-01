@echo off
chcp 65001 >nul
set "PYTHONUTF8=1"
set "PYTHONIOENCODING=utf-8"
cd /d "%~dp0"
title 4. HOC VIEN PC BOOK BRIDGE (127.0.0.1:8770 - OCR OFFLINE + DOCX)
color 0B

if not exist "_01_SACH_CHO_DUC" mkdir "_01_SACH_CHO_DUC"
if not exist "pc_book_bridge\logs" mkdir "pc_book_bridge\logs"

echo ================================================================================
echo   HOC VIEN SOLO ARCHITECT v3.2.5 - PC BOOK BRIDGE (127.0.0.1:8770)
echo   - Doc thang .PDF (scan / PUA / CMap / 2-cot / 200MB) va .DOCX (0 Upload)
echo   - Chay OpenCV + RapidOCR ONNX 100%% Offline CPU (0 Free API Key)
echo   - Bat tay Token tu dong 0-cham voi Web App (app-hoc-vibe-code.vercel.app)
echo ================================================================================
echo.

REM --- SINGLETON CHECK: Neu Bridge dang chay -> mo thang Web kem Token cu ---
powershell -NoProfile -Command "try { $r = Invoke-WebRequest -UseBasicParsing -TimeoutSec 2 'http://127.0.0.1:8770/health'; if ($r.StatusCode -eq 200) { exit 0 } } catch {}; exit 1" >nul 2>&1
if "%ERRORLEVEL%"=="0" goto :ALREADY_RUNNING

set "WEB_URL=https://app-hoc-vibe-code.vercel.app"
set "PY_BIN="
set "S16_VENV_CFG=%USERPROFILE%\.hv_bridge_venv.txt"

if exist "pc_book_bridge\.venv\Scripts\python.exe" set "PY_BIN=pc_book_bridge\.venv\Scripts\python.exe"
if "%PY_BIN%"=="" if exist "%S16_VENV_CFG%" (
  set /p SAVED_VENV=<"%S16_VENV_CFG%"
  if exist "%SAVED_VENV%" set "PY_BIN=%SAVED_VENV%"
)

echo   [1] Mac dinh 4s: BAT PC BRIDGE & TU MO WEB XUONG DUC SACH
echo   [2] Cai dat / Sua moi truong .venv rieng cho Bridge (PyMuPDF, DOCX, OpenCV, RapidOCR)
echo   [3] Dung chung .venv cua S16 ocr_studio (tiet kiem ~500MB o cung)
echo   [4] Mo thu muc tha sach (_01_SACH_CHO_DUC)
echo.
choice /c 1234 /t 4 /d 1 /n /m "Chon [1/2/3/4]: "
if errorlevel 4 goto :OPEN_IN
if errorlevel 3 goto :LINK_S16
if errorlevel 2 goto :INSTALL_VENV
goto :RUN_BRIDGE

:ALREADY_RUNNING
echo [OK] PC Book Bridge dang chay san o cong 127.0.0.1:8770!
echo      Dang mo lai Web Xuong Duc Sach voi Token phien hien tai...
powershell -NoProfile -Command "$f = Join-Path $env:TEMP 'hv_bridge_session.json'; if (Test-Path $f) { $j = Get-Content $f -Raw | ConvertFrom-Json; Start-Process ($j.webUrl.TrimEnd('/') + '/?bridge_token=' + $j.token + '#studio') } else { Start-Process 'https://app-hoc-vibe-code.vercel.app/#studio' }"
timeout /t 3 >nul
exit /b 0

:OPEN_IN
explorer "%~dp0_01_SACH_CHO_DUC"
goto :RUN_BRIDGE

:LINK_S16
echo.
echo Dan duong dan thu muc S16 (VD: C:\3012----S16_VER6_MASTER_FULL_FINAL - Copy)
set /p S16_DIR="Thu muc S16: "
if exist "%S16_DIR%\ocr_studio\.venv\Scripts\python.exe" (
  >"%S16_VENV_CFG%" echo %S16_DIR%\ocr_studio\.venv\Scripts\python.exe
  set "PY_BIN=%S16_DIR%\ocr_studio\.venv\Scripts\python.exe"
  echo [OK] Da lien ket dung chung .venv cua S16!
  goto :RUN_BRIDGE
)
echo [CANH BAO] Khong tim thay ocr_studio\.venv\Scripts\python.exe trong thu muc vua nhap.
pause
goto :RUN_BRIDGE

:INSTALL_VENV
echo.
echo [CAI DAT] Dang tim Python 3.10 - 3.12 (uu tien de cai RapidOCR ONNX)...
set "BASE_PY="
py -3.12 --version >nul 2>&1 && set "BASE_PY=py -3.12"
if "%BASE_PY%"=="" py -3.11 --version >nul 2>&1 && set "BASE_PY=py -3.11"
if "%BASE_PY%"=="" py -3.10 --version >nul 2>&1 && set "BASE_PY=py -3.10"
if "%BASE_PY%"=="" where python >nul 2>&1 && set "BASE_PY=python"
if "%BASE_PY%"=="" (
  echo [LOI] May chua cai Python 3! Tai Python 3.12 tai python.org roi chay lai.
  pause
  exit /b 1
)
echo [INFO] Dung trinh bien dich: %BASE_PY%
%BASE_PY% -m venv "pc_book_bridge\.venv"
if errorlevel 1 (
  echo [LOI] Khong tao duoc .venv!
  pause
  exit /b 1
)
"pc_book_bridge\.venv\Scripts\python.exe" -m pip install --upgrade pip
"pc_book_bridge\.venv\Scripts\python.exe" -m pip install -r "pc_book_bridge\requirements.txt"
set "PY_BIN=pc_book_bridge\.venv\Scripts\python.exe"
echo [OK] Cai dat moi truong Bridge hoan tat!
echo.

:RUN_BRIDGE
if "%PY_BIN%"=="" (
  py -3.12 --version >nul 2>&1 && set "PY_BIN=py -3.12"
)
if "%PY_BIN%"=="" (
  py -3.11 --version >nul 2>&1 && set "PY_BIN=py -3.11"
)
if "%PY_BIN%"=="" where python >nul 2>&1 && set "PY_BIN=python"
if "%PY_BIN%"=="" (
  echo [LOI] Khong tim thay Python! Hay chay muc [2] sau khi cai Python 3.12.
  pause
  exit /b 1
)
echo [KHOI DONG] Dung Python: %PY_BIN%
echo [LUU Y] Giu cua so den nay mo trong khi dung PC Bridge. Dong cua so = tat Bridge.
echo.
%PY_BIN% "pc_book_bridge\bridge_server.py" --web-url "%WEB_URL%"
pause
exit /b %ERRORLEVEL%
