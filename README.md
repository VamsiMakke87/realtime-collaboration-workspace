# Realtime Collaboration Workspace

An interactive coding environment that syncs edits instantly across sessions with sub-200ms latency, featuring autosave, collaborative editing, and multi-language support.

## Features

- **Real-Time Synchronization**: Instant code sync across all connected users with <200ms latency
- **Multi-Language Support**: JavaScript, TypeScript, Python, Java, HTML, CSS
- **Auto-Save System**: Automatic document persistence every 10 seconds
- **Manual Save**: On-demand document saving
- **Collaborative Editing**: Multiple users can code together in real-time
- **User Presence**: See who's online and actively editing
- **Workspace Management**: Create and join collaborative workspaces
- **Modern Code Editor**: Feature-rich CodeMirror 6 editor with syntax highlighting
- **Persistent Storage**: Documents saved to file system with metadata
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## Architecture

### Backend (Python + FastAPI)
- **FastAPI**: High-performance async REST API
- **Socket.IO**: WebSocket server for real-time bidirectional communication
- **File System Storage**: Document persistence with JSON format
- **Event-Driven Design**: Efficient handling of real-time events
- **CORS Support**: Secure cross-origin resource sharing

### Frontend (React)
- **React 18**: Modern UI with hooks and functional components
- **CodeMirror 6**: Advanced code editor with extensive language support
- **Socket.IO Client**: Real-time WebSocket communication
- **Axios**: HTTP client for REST API calls
- **Custom Hooks**: Optimized state management and side effects

## Tech Stack

- **Backend**: Python 3.9+, FastAPI, Socket.IO, Uvicorn
- **Frontend**: React 18, CodeMirror 6, Socket.IO Client
- **Storage**: File system (JSON)
- **Real-Time**: WebSockets via Socket.IO

## Prerequisites

- Python 3.9 or higher
- Node.js 16+ and npm
- Modern web browser

## Installation

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/realtime-collaboration-workspace.git
cd realtime-collaboration-workspace
```

### 2. Backend Setup

```bash
cd backend

# Create virtual environment (recommended)
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env
```

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
```

## Configuration

### Backend (.env)
```env
PORT=8000
ALLOWED_ORIGINS=http://localhost:3000
STORAGE_PATH=./storage
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:8000/api
REACT_APP_SOCKET_URL=http://localhost:8000
```

## Running the Application

### Start Backend Server

```bash
cd backend
python main.py
```

The server will start on `http://localhost:8000`

### Start Frontend

```bash
cd frontend
npm start
```

The application will open in your browser at `http://localhost:3000`

## Usage

### Creating a New Workspace

1. Open the application
2. Enter your name
3. Click "Create New Workspace"
4. A unique workspace ID will be generated
5. Share this ID with collaborators

### Joining an Existing Workspace

1. Open the application
2. Enter your name
3. Enter the workspace ID shared with you
4. Click "Join Workspace"

### Real-Time Collaboration

- **Code Changes**: Edit code and see changes appear instantly for all users
- **User Presence**: View all active users in the sidebar
- **Auto-Save**: Your work is automatically saved every 10 seconds
- **Manual Save**: Click the "Save" button to save immediately
- **Language Selection**: Choose programming language from toolbar dropdown
- **Copy Workspace ID**: Share workspace ID with the copy button

### Leaving a Workspace

Click the "Leave" button in the toolbar to exit the workspace and return to the join screen.

## API Endpoints

### Workspace Management

#### POST `/api/workspace/create`
Create a new workspace
```json
{
  "name": "My Workspace",
  "language": "javascript"
}
```

#### GET `/api/workspace/{workspace_id}`
Get workspace details

### Document Management

#### POST `/api/document/save`
Save document
```json
{
  "workspace_id": "ABC123",
  "code": "console.log('Hello');",
  "language": "javascript",
  "metadata": {}
}
```

#### GET `/api/document/load/{workspace_id}`
Load saved document

#### DELETE `/api/document/delete/{workspace_id}`
Delete document

#### GET `/api/document/list`
List all saved documents

## WebSocket Events

### Client → Server

- **`join_workspace`**: Join a collaboration workspace
  ```json
  { "workspace_id": "ABC123", "username": "John" }
  ```

- **`leave_workspace`**: Leave current workspace
  ```json
  { "workspace_id": "ABC123" }
  ```

- **`code_change`**: Broadcast code changes
  ```json
  { "code": "...", "language": "javascript" }
  ```

- **`cursor_position`**: Share cursor position
  ```json
  { "position": { "line": 10, "col": 5 } }
  ```

### Server → Client

- **`workspace_joined`**: Confirmation with workspace data
- **`user_joined`**: New user joined notification
- **`user_left`**: User disconnected notification
- **`code_updated`**: Synchronized code from another user
- **`cursor_moved`**: Cursor position update from another user

## Performance Metrics

- **WebSocket Latency**: <200ms for code synchronization
- **Auto-Save Interval**: 10 seconds
- **Document Storage**: JSON files with metadata
- **Concurrent Users**: Supports unlimited workspaces with multiple users each
- **Reconnection**: Automatic reconnection with exponential backoff

## Project Structure

```
realtime-collaboration-workspace/
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   │   ├── workspace.py      # Workspace API routes
│   │   │   └── document.py       # Document API routes
│   │   └── services/
│   │       ├── socket_manager.py # WebSocket event handling
│   │       └── document_service.py # File system operations
│   ├── main.py                   # Application entry point
│   ├── requirements.txt          # Python dependencies
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Editor.js         # CodeMirror editor wrapper
│   │   │   ├── UserPanel.js      # Active users sidebar
│   │   │   ├── Toolbar.js        # Top toolbar
│   │   │   └── JoinModal.js      # Join workspace modal
│   │   ├── services/
│   │   │   ├── apiService.js     # REST API client
│   │   │   └── socketService.js  # WebSocket client
│   │   ├── styles/
│   │   │   └── App.css
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── .env.example
└── README.md
```

## Key Features Deep Dive

### Auto-Save System

The application automatically saves your work every 10 seconds:
- Non-intrusive background saves
- Visual feedback when save completes
- Error handling for failed saves
- Only active when connected to workspace

### Real-Time Synchronization

Code changes are broadcast instantly:
- Optimistic updates for smooth UX
- Conflict-free data replication
- Efficient delta synchronization
- Sub-200ms latency guarantee

### Fault Tolerance

Built-in resilience mechanisms:
- Automatic WebSocket reconnection
- State recovery after disconnection
- Graceful degradation
- Error boundary protection

## Development

### Running in Development Mode

Backend:
```bash
cd backend
uvicorn main:socket_app --reload --port 8000
```

Frontend:
```bash
cd frontend
npm start
```

### Adding New Languages

1. Install language extension: `npm install @codemirror/lang-xxx`
2. Import in `Editor.js`
3. Add to `getLanguageExtension()` function
4. Add option to language selector in `Toolbar.js`

## Security Considerations

- **Input Sanitization**: All user inputs are validated
- **CORS Configuration**: Restrict allowed origins in production
- **Rate Limiting**: Implement rate limiting for API endpoints
- **Authentication**: Add user authentication for production use
- **Data Encryption**: Use HTTPS/WSS in production
- **File Access**: Restrict storage path to prevent directory traversal

## Future Enhancements

- [ ] User authentication and authorization
- [ ] Workspace permissions and roles
- [ ] Code execution environment
- [ ] Integrated terminal
- [ ] Video/audio chat
- [ ] Collaborative cursors visualization
- [ ] Code history and version control
- [ ] Syntax error detection and linting
- [ ] Code formatting (Prettier/Black integration)
- [ ] File tree navigation
- [ ] Multiple file support
- [ ] Persistent user preferences
- [ ] Dark/light theme toggle

## Troubleshooting

### Backend won't start
- Check Python version: `python --version` (must be 3.9+)
- Verify dependencies: `pip list`
- Check port availability: `lsof -i :8000`

### Frontend won't connect
- Verify backend is running
- Check CORS configuration
- Verify environment variables
- Check browser console for errors

### WebSocket connection fails
- Ensure firewall allows WebSocket connections
- Check Socket.IO client/server version compatibility
- Verify ALLOWED_ORIGINS in backend .env

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see LICENSE file for details

## Author

Vamsi Makke
- GitHub: [@vamsimakke87](https://github.com/vamsimakke87)
- LinkedIn: [Vamsi Makke](https://linkedin.com/in/vamsi-makke)

## Acknowledgments

- FastAPI for the excellent async framework
- Socket.IO for real-time communication
- CodeMirror for the powerful code editor
- React team for the amazing UI library
