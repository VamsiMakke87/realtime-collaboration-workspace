import json
import aiofiles
from pathlib import Path
from typing import Optional
from datetime import datetime

class DocumentService:
    def __init__(self, storage_path: str = "./storage"):
        self.storage_path = Path(storage_path)
        self.storage_path.mkdir(parents=True, exist_ok=True)

    async def save_document(self, workspace_id: str, code: str, language: str, metadata: Optional[dict] = None):
        """Save document to file system"""
        try:
            document_data = {
                "workspace_id": workspace_id,
                "code": code,
                "language": language,
                "metadata": metadata or {},
                "saved_at": datetime.now().isoformat()
            }

            file_path = self.storage_path / f"{workspace_id}.json"

            async with aiofiles.open(file_path, 'w') as f:
                await f.write(json.dumps(document_data, indent=2))

            return True
        except Exception as e:
            print(f"Error saving document: {e}")
            return False

    async def load_document(self, workspace_id: str) -> Optional[dict]:
        """Load document from file system"""
        try:
            file_path = self.storage_path / f"{workspace_id}.json"

            if not file_path.exists():
                return None

            async with aiofiles.open(file_path, 'r') as f:
                content = await f.read()
                return json.loads(content)

        except Exception as e:
            print(f"Error loading document: {e}")
            return None

    async def delete_document(self, workspace_id: str) -> bool:
        """Delete document from file system"""
        try:
            file_path = self.storage_path / f"{workspace_id}.json"

            if file_path.exists():
                file_path.unlink()
                return True

            return False

        except Exception as e:
            print(f"Error deleting document: {e}")
            return False

    async def list_documents(self) -> list:
        """List all saved documents"""
        try:
            documents = []

            for file_path in self.storage_path.glob("*.json"):
                async with aiofiles.open(file_path, 'r') as f:
                    content = await f.read()
                    data = json.loads(content)
                    documents.append({
                        "workspace_id": data["workspace_id"],
                        "language": data["language"],
                        "saved_at": data["saved_at"]
                    })

            return documents

        except Exception as e:
            print(f"Error listing documents: {e}")
            return []
