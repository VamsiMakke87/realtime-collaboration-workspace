from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
from app.services.document_service import DocumentService

router = APIRouter()
document_service = DocumentService()

class SaveDocumentRequest(BaseModel):
    workspace_id: str
    code: str
    language: str
    metadata: Optional[dict] = None

@router.post("/save")
async def save_document(request: SaveDocumentRequest):
    """Save workspace document"""
    success = await document_service.save_document(
        request.workspace_id,
        request.code,
        request.language,
        request.metadata
    )

    if not success:
        raise HTTPException(status_code=500, detail="Failed to save document")

    return {"message": "Document saved successfully", "workspace_id": request.workspace_id}

@router.get("/load/{workspace_id}")
async def load_document(workspace_id: str):
    """Load workspace document"""
    document = await document_service.load_document(workspace_id)

    if not document:
        raise HTTPException(status_code=404, detail="Document not found")

    return document

@router.delete("/delete/{workspace_id}")
async def delete_document(workspace_id: str):
    """Delete workspace document"""
    success = await document_service.delete_document(workspace_id)

    if not success:
        raise HTTPException(status_code=404, detail="Document not found")

    return {"message": "Document deleted successfully"}

@router.get("/list")
async def list_documents():
    """List all saved documents"""
    documents = await document_service.list_documents()
    return {"documents": documents}
