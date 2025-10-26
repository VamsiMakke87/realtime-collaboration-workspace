import React, { useState, useEffect, useCallback } from 'react';
import Editor from './components/Editor';
import UserPanel from './components/UserPanel';
import Toolbar from './components/Toolbar';
import JoinModal from './components/JoinModal';
import socketService from './services/socketService';
import apiService from './services/apiService';
import './styles/App.css';

function App() {
  const [code, setCode] = useState('// Start coding...\n');
  const [language, setLanguage] = useState('javascript');
  const [workspaceId, setWorkspaceId] = useState('');
  const [username, setUsername] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [users, setUsers] = useState([]);
  const [showJoinModal, setShowJoinModal] = useState(true);
  const [autoSaveStatus, setAutoSaveStatus] = useState('');

  // Auto-save functionality
  useEffect(() => {
    if (!isConnected || !workspaceId) return;

    const autoSaveInterval = setInterval(async () => {
      try {
        await apiService.saveDocument(workspaceId, code, language);
        setAutoSaveStatus('Saved');
        setTimeout(() => setAutoSaveStatus(''), 2000);
      } catch (error) {
        setAutoSaveStatus('Save failed');
        console.error('Auto-save error:', error);
      }
    }, 10000); // Auto-save every 10 seconds

    return () => clearInterval(autoSaveInterval);
  }, [code, language, workspaceId, isConnected]);

  // Socket event handlers
  useEffect(() => {
    socketService.on('workspace_joined', (data) => {
      setCode(data.code || '// Start coding...\n');
      setLanguage(data.language || 'javascript');
      setUsers(data.users || []);
    });

    socketService.on('user_joined', (data) => {
      setUsers(prev => [...prev, { user_id: data.user_id, username: data.username }]);
    });

    socketService.on('user_left', (data) => {
      setUsers(prev => prev.filter(u => u.user_id !== data.user_id));
    });

    socketService.on('code_updated', (data) => {
      setCode(data.code);
      if (data.language) setLanguage(data.language);
    });

    return () => {
      socketService.off('workspace_joined');
      socketService.off('user_joined');
      socketService.off('user_left');
      socketService.off('code_updated');
    };
  }, []);

  const handleJoinWorkspace = async (workspaceId, username) => {
    try {
      socketService.connect();
      socketService.emit('join_workspace', { workspace_id: workspaceId, username });

      setWorkspaceId(workspaceId);
      setUsername(username);
      setIsConnected(true);
      setShowJoinModal(false);

      // Try to load existing document
      try {
        const document = await apiService.loadDocument(workspaceId);
        if (document) {
          setCode(document.code);
          setLanguage(document.language);
        }
      } catch (err) {
        // Document doesn't exist, that's okay
        console.log('No existing document found');
      }
    } catch (error) {
      console.error('Failed to join workspace:', error);
      alert('Failed to join workspace');
    }
  };

  const handleCodeChange = useCallback((newCode) => {
    setCode(newCode);
    if (isConnected) {
      socketService.emit('code_change', { code: newCode, language });
    }
  }, [isConnected, language]);

  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage);
    if (isConnected) {
      socketService.emit('code_change', { code, language: newLanguage });
    }
  };

  const handleSaveManual = async () => {
    try {
      await apiService.saveDocument(workspaceId, code, language);
      setAutoSaveStatus('Saved manually');
      setTimeout(() => setAutoSaveStatus(''), 2000);
    } catch (error) {
      alert('Failed to save document');
    }
  };

  const handleLeaveWorkspace = () => {
    if (isConnected) {
      socketService.emit('leave_workspace', { workspace_id: workspaceId });
      socketService.disconnect();
    }

    setIsConnected(false);
    setWorkspaceId('');
    setUsername('');
    setUsers([]);
    setShowJoinModal(true);
  };

  return (
    <div className="App">
      {showJoinModal && (
        <JoinModal onJoin={handleJoinWorkspace} />
      )}

      {!showJoinModal && (
        <>
          <Toolbar
            workspaceId={workspaceId}
            language={language}
            onLanguageChange={handleLanguageChange}
            onSave={handleSaveManual}
            onLeave={handleLeaveWorkspace}
            autoSaveStatus={autoSaveStatus}
          />

          <div className="main-content">
            <Editor
              code={code}
              language={language}
              onChange={handleCodeChange}
            />

            <UserPanel
              users={users}
              currentUsername={username}
            />
          </div>
        </>
      )}
    </div>
  );
}

export default App;
