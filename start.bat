@echo off
chcp 65001 >nul
title 车辆盲区检测系统 - 一键启动
cd /d "%~dp0"

rem 检查 Node.js 环境
where node >nul 2>nul
if errorlevel 1 (
    echo [错误] 未检测到 Node.js，请先安装：https://nodejs.org/
    pause
    exit /b 1
)

rem 首次运行自动安装依赖
if not exist node_modules (
    echo [1/3] 首次运行，正在安装依赖，请稍候...
    call npm install
    if errorlevel 1 (
        echo [错误] 依赖安装失败
        pause
        exit /b 1
    )
) else (
    echo [1/3] 依赖已安装，跳过
)

echo [2/3] 正在启动前端(5173)与后端(3000)...
rem 6 秒后自动打开浏览器
start "" /b cmd /c "timeout /t 6 /nobreak >nul & start http://localhost:5173"

echo [3/3] 启动中，关闭此窗口或按 Ctrl+C 即可停止服务...
echo.
call npm start

pause
