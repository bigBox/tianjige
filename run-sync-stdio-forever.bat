@echo off
chcp 65001 >nul
set WECHATSYNC_TOKEN=f9eb4389-c5cf-43d8-9062-46a13dbf29c3
:loop
echo [%date% %time%] Starting sync-assistant MCP server (stdio mode)...
node "D:\shuzizican\tianjige\Wechatsync-2\packages\mcp-server\dist\index.js"
echo [%date% %time%] Server exited, restarting in 2 seconds...
timeout /t 2 /nobreak >nul
goto loop
