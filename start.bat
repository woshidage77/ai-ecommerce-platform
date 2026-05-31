@echo off
chcp 65001 >nul
title AI 电商平台 - 启动中...

echo.
echo ╔══════════════════════════════════════╗
echo ║   AI 增强型电商管理平台 - 启动脚本  ║
echo ╚══════════════════════════════════════╝
echo.

:: 启动 AI 服务（Python FastAPI :8000）
echo [1/2] 启动 AI 服务 (端口 8000)...
start "AI-Service" cmd /k "cd /d D:\codex_prorject\ai_project\aidianshang\ai-service && echo AI 服务启动中... http://localhost:8000 && python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload"

:: 等 AI 服务先起来
timeout /t 4 /nobreak >nul

:: 启动前端 (Vue + Vite :5173)
echo [2/2] 启动前端 (端口 5173)...
start "Frontend" cmd /k "cd /d D:\codex_prorject\ai_project\aidianshang\frontend && echo 前端启动中... http://localhost:5173 && npm run dev"

timeout /t 5 /nobreak >nul

echo.
echo ═══════════════════════════════════════
echo   启动完成！
echo.
echo   ★ 浏览器打开: http://localhost:5173
echo   ★ 账号: admin  密码: admin123
echo   ★ AI 健康检查: http://localhost:8000/health
echo.
echo   关闭本窗口即可（不会影响服务）
echo ═══════════════════════════════════════
echo.
pause