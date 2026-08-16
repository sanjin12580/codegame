#!/usr/bin/env bash
# CodeGame 一键启动（开发模式：Vite 热更新）
# 用法: ./start.sh [端口]   （默认 8000）
set -e
PORT="${1:-8000}"
cd "$(dirname "$0")"
exec npx vite --port "$PORT"
