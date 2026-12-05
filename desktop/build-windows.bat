@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo === WikiBox Studio - gerando o executavel (.exe) ===
where npm >nul 2>nul || (echo [ERRO] Node.js nao encontrado. Instale a versao LTS: https://nodejs.org & pause & exit /b 1)
where cargo >nul 2>nul || (echo [ERRO] Rust nao encontrado. Instale com: https://rustup.rs & pause & exit /b 1)
call npm install --no-audit --no-fund || goto :err
call npx tauri build || goto :err
echo.
echo Pronto!
echo  - Programa portatil: src-tauri\target\release\wikibox-studio.exe
echo  - Instaladores:      src-tauri\target\release\bundle\nsis  e  \msi
explorer "src-tauri\target\release\bundle"
pause
exit /b 0
:err
echo.
echo [ERRO] O build falhou. Veja as mensagens acima.
pause
exit /b 1
