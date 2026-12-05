#!/usr/bin/env sh
# WikiBox Studio — gera o aplicativo desktop (Linux: .deb/.AppImage/.rpm · macOS: .app/.dmg)
set -e
cd "$(dirname "$0")"
command -v npm >/dev/null 2>&1 || { echo "Node.js não encontrado (https://nodejs.org)"; exit 1; }
command -v cargo >/dev/null 2>&1 || { echo "Rust não encontrado (https://rustup.rs)"; exit 1; }
npm install --no-audit --no-fund
npx tauri build
echo "Pronto: src-tauri/target/release/bundle/"
