import json
from typing import Dict, Set
from datetime import datetime

class SocketManager:
    def __init__(self, sio):
        self.sio = sio
        self.workspaces: Dict[str, Dict] = {}
        self.user_sessions: Dict[str, Dict] = {}

    async def handle_connect(self, sid):
        print(f"Client connected: {sid}")
        self.user_sessions[sid] = {
            "sid": sid,
            "workspace_id": None,
            "username": "Anonymous",
            "connected_at": datetime.now().isoformat()
        }

    async def handle_disconnect(self, sid):
        print(f"Client disconnected: {sid}")

        if sid in self.user_sessions:
            workspace_id = self.user_sessions[sid].get("workspace_id")

            if workspace_id and workspace_id in self.workspaces:
                # Remove user from workspace
                self.workspaces[workspace_id]["users"].discard(sid)

                # Notify others in workspace
                await self.sio.emit(
                    "user_left",
                    {"user_id": sid},
                    room=workspace_id,
                    skip_sid=sid
                )

                # Clean up empty workspaces
                if len(self.workspaces[workspace_id]["users"]) == 0:
                    del self.workspaces[workspace_id]

            del self.user_sessions[sid]

    async def handle_join_workspace(self, sid, data):
        workspace_id = data.get("workspace_id")
        username = data.get("username", "Anonymous")

        if not workspace_id:
            await self.sio.emit("error", {"message": "Workspace ID required"}, to=sid)
            return

        # Initialize workspace if it doesn't exist
        if workspace_id not in self.workspaces:
            self.workspaces[workspace_id] = {
                "id": workspace_id,
                "users": set(),
                "code": "",
                "language": "javascript",
                "created_at": datetime.now().isoformat()
            }

        # Add user to workspace
        self.workspaces[workspace_id]["users"].add(sid)
        self.user_sessions[sid]["workspace_id"] = workspace_id
        self.user_sessions[sid]["username"] = username

        # Join Socket.IO room
        await self.sio.enter_room(sid, workspace_id)

        # Send current workspace state to joining user
        await self.sio.emit(
            "workspace_joined",
            {
                "workspace_id": workspace_id,
                "code": self.workspaces[workspace_id]["code"],
                "language": self.workspaces[workspace_id]["language"],
                "users": [
                    {
                        "user_id": user_sid,
                        "username": self.user_sessions[user_sid]["username"]
                    }
                    for user_sid in self.workspaces[workspace_id]["users"]
                ]
            },
            to=sid
        )

        # Notify others in workspace
        await self.sio.emit(
            "user_joined",
            {"user_id": sid, "username": username},
            room=workspace_id,
            skip_sid=sid
        )

        print(f"User {username} ({sid}) joined workspace {workspace_id}")

    async def handle_leave_workspace(self, sid, data):
        workspace_id = self.user_sessions[sid].get("workspace_id")

        if not workspace_id:
            return

        if workspace_id in self.workspaces:
            self.workspaces[workspace_id]["users"].discard(sid)

            await self.sio.emit(
                "user_left",
                {"user_id": sid},
                room=workspace_id,
                skip_sid=sid
            )

            if len(self.workspaces[workspace_id]["users"]) == 0:
                del self.workspaces[workspace_id]

        await self.sio.leave_room(sid, workspace_id)
        self.user_sessions[sid]["workspace_id"] = None

    async def handle_code_change(self, sid, data):
        workspace_id = self.user_sessions[sid].get("workspace_id")

        if not workspace_id or workspace_id not in self.workspaces:
            return

        code = data.get("code", "")
        language = data.get("language")

        # Update workspace state
        self.workspaces[workspace_id]["code"] = code
        if language:
            self.workspaces[workspace_id]["language"] = language

        # Broadcast to all users in workspace except sender
        await self.sio.emit(
            "code_updated",
            {
                "code": code,
                "language": language,
                "user_id": sid,
                "timestamp": datetime.now().isoformat()
            },
            room=workspace_id,
            skip_sid=sid
        )

    async def handle_cursor_position(self, sid, data):
        workspace_id = self.user_sessions[sid].get("workspace_id")

        if not workspace_id:
            return

        await self.sio.emit(
            "cursor_moved",
            {
                "user_id": sid,
                "position": data.get("position"),
                "username": self.user_sessions[sid]["username"]
            },
            room=workspace_id,
            skip_sid=sid
        )

    async def handle_user_selection(self, sid, data):
        workspace_id = self.user_sessions[sid].get("workspace_id")

        if not workspace_id:
            return

        await self.sio.emit(
            "selection_changed",
            {
                "user_id": sid,
                "selection": data.get("selection"),
                "username": self.user_sessions[sid]["username"]
            },
            room=workspace_id,
            skip_sid=sid
        )
