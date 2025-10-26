import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import socketio
import uvicorn
from dotenv import load_dotenv
from app.routes import workspace, document
from app.services.socket_manager import SocketManager

load_dotenv()

app = FastAPI(title="Realtime Collaboration Workspace")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("ALLOWED_ORIGINS", "http://localhost:3000").split(","),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Socket.IO setup
sio = socketio.AsyncServer(
    async_mode='asgi',
    cors_allowed_origins='*',
    logger=True,
    engineio_logger=True
)

socket_app = socketio.ASGIApp(sio, app)
socket_manager = SocketManager(sio)

# Include routers
app.include_router(workspace.router, prefix="/api/workspace", tags=["workspace"])
app.include_router(document.router, prefix="/api/document", tags=["document"])

@app.get("/")
async def root():
    return {"message": "Realtime Collaboration Workspace API", "status": "active"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

# Socket.IO event handlers
@sio.event
async def connect(sid, environ):
    await socket_manager.handle_connect(sid)

@sio.event
async def disconnect(sid):
    await socket_manager.handle_disconnect(sid)

@sio.event
async def join_workspace(sid, data):
    await socket_manager.handle_join_workspace(sid, data)

@sio.event
async def leave_workspace(sid, data):
    await socket_manager.handle_leave_workspace(sid, data)

@sio.event
async def code_change(sid, data):
    await socket_manager.handle_code_change(sid, data)

@sio.event
async def cursor_position(sid, data):
    await socket_manager.handle_cursor_position(sid, data)

@sio.event
async def user_selection(sid, data):
    await socket_manager.handle_user_selection(sid, data)

if __name__ == "__main__":
    uvicorn.run(
        "main:socket_app",
        host="0.0.0.0",
        port=int(os.getenv("PORT", 8000)),
        reload=True
    )
