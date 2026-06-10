@echo off
chcp 65001 >nul
set WECHATSYNC_TOKEN=f9eb4389-c5cf-43d8-9062-46a13dbf29c3
set SYNC_WS_PORT=9527
set SYNC_HTTP_PORT=9528
node "D:\shuzizican\tianjige\Wechatsync-2\packages\mcp-server\dist\index.js" --sse
