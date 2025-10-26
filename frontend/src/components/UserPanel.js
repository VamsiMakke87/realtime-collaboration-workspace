import React from 'react';

const UserPanel = ({ users, currentUsername }) => {
  const getRandomColor = (userId) => {
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7B731'];
    const index = userId.charCodeAt(0) % colors.length;
    return colors[index];
  };

  return (
    <div className="user-panel">
      <div className="user-panel-header">
        <h3>Active Users ({users.length})</h3>
      </div>

      <div className="user-list">
        {users.map((user) => (
          <div key={user.user_id} className="user-item">
            <div
              className="user-avatar"
              style={{ backgroundColor: getRandomColor(user.user_id) }}
            >
              {user.username.charAt(0).toUpperCase()}
            </div>
            <div className="user-info">
              <span className="user-name">
                {user.username}
                {user.username === currentUsername && ' (You)'}
              </span>
              <span className="user-status">Online</span>
            </div>
          </div>
        ))}
      </div>

      {users.length === 0 && (
        <div className="no-users">
          <p>No other users in this workspace</p>
        </div>
      )}
    </div>
  );
};

export default UserPanel;
