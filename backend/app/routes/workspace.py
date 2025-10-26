from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
import secrets

router = APIRouter()

class CreateWorkspaceRequest(BaseModel):
    name: Optional[str] = "Untitled Workspace"
    language: Optional[str] = "javascript"

class WorkspaceResponse(BaseModel):
    workspace_id: str
    name: str
    language: str

@router.post("/create", response_model=WorkspaceResponse)
async def create_workspace(request: CreateWorkspaceRequest):
    """Create a new workspace"""
    workspace_id = secrets.token_urlsafe(8)

    return WorkspaceResponse(
        workspace_id=workspace_id,
        name=request.name,
        language=request.language
    )

@router.get("/{workspace_id}")
async def get_workspace(workspace_id: str):
    """Get workspace details"""
    # In a real app, this would fetch from database
    return {
        "workspace_id": workspace_id,
        "status": "active"
    }
