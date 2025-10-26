import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

class ApiService {
  async saveDocument(workspaceId, code, language, metadata = {}) {
    try {
      const response = await axios.post(`${API_BASE_URL}/document/save`, {
        workspace_id: workspaceId,
        code,
        language,
        metadata
      });
      return response.data;
    } catch (error) {
      console.error('Save document error:', error);
      throw error;
    }
  }

  async loadDocument(workspaceId) {
    try {
      const response = await axios.get(`${API_BASE_URL}/document/load/${workspaceId}`);
      return response.data;
    } catch (error) {
      console.error('Load document error:', error);
      throw error;
    }
  }

  async deleteDocument(workspaceId) {
    try {
      const response = await axios.delete(`${API_BASE_URL}/document/delete/${workspaceId}`);
      return response.data;
    } catch (error) {
      console.error('Delete document error:', error);
      throw error;
    }
  }

  async listDocuments() {
    try {
      const response = await axios.get(`${API_BASE_URL}/document/list`);
      return response.data;
    } catch (error) {
      console.error('List documents error:', error);
      throw error;
    }
  }

  async createWorkspace(name, language) {
    try {
      const response = await axios.post(`${API_BASE_URL}/workspace/create`, {
        name,
        language
      });
      return response.data;
    } catch (error) {
      console.error('Create workspace error:', error);
      throw error;
    }
  }
}

export default new ApiService();
