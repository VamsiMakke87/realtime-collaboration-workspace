import React from 'react';

const Toolbar = ({ workspaceId, language, onLanguageChange, onSave, onLeave, autoSaveStatus }) => {
  const copyWorkspaceId = () => {
    navigator.clipboard.writeText(workspaceId);
    alert('Workspace ID copied to clipboard!');
  };

  return (
    <div className="toolbar">
      <div className="toolbar-left">
        <h1>Realtime Workspace</h1>
        <div className="workspace-id">
          <span>ID: {workspaceId}</span>
          <button onClick={copyWorkspaceId} className="copy-btn">Copy</button>
        </div>
      </div>

      <div className="toolbar-center">
        <div className="language-selector">
          <label>Language:</label>
          <select value={language} onChange={(e) => onLanguageChange(e.target.value)}>
            <option value="javascript">JavaScript</option>
            <option value="typescript">TypeScript</option>
            <option value="python">Python</option>
            <option value="java">Java</option>
            <option value="html">HTML</option>
            <option value="css">CSS</option>
          </select>
        </div>
      </div>

      <div className="toolbar-right">
        {autoSaveStatus && (
          <span className="autosave-status">{autoSaveStatus}</span>
        )}
        <button onClick={onSave} className="save-btn">Save</button>
        <button onClick={onLeave} className="leave-btn">Leave</button>
      </div>
    </div>
  );
};

export default Toolbar;
