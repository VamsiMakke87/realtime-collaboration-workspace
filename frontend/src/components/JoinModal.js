import React, { useState } from 'react';

const JoinModal = ({ onJoin }) => {
  const [username, setUsername] = useState('');
  const [workspaceId, setWorkspaceId] = useState('');
  const [isCreatingNew, setIsCreatingNew] = useState(false);

  const generateWorkspaceId = () => {
    const id = Math.random().toString(36).substring(2, 10).toUpperCase();
    setWorkspaceId(id);
    setIsCreatingNew(true);
  };

  const handleJoin = () => {
    if (!username.trim()) {
      alert('Please enter your name');
      return;
    }

    if (!workspaceId.trim()) {
      alert('Please enter a workspace ID or create a new one');
      return;
    }

    onJoin(workspaceId, username);
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Join Workspace</h2>

        <div className="modal-content">
          <div className="input-group">
            <label>Your Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleJoin()}
            />
          </div>

          <div className="input-group">
            <label>Workspace ID</label>
            <input
              type="text"
              placeholder="Enter workspace ID"
              value={workspaceId}
              onChange={(e) => {
                setWorkspaceId(e.target.value);
                setIsCreatingNew(false);
              }}
              onKeyPress={(e) => e.key === 'Enter' && handleJoin()}
            />
          </div>

          <div className="modal-actions">
            <button onClick={generateWorkspaceId} className="secondary-btn">
              Create New Workspace
            </button>
            <button onClick={handleJoin} className="primary-btn">
              {isCreatingNew ? 'Create & Join' : 'Join Workspace'}
            </button>
          </div>

          {isCreatingNew && (
            <div className="info-message">
              New workspace created! Share this ID with others to collaborate.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JoinModal;
