# Web Based Text Editor - Full Stack Application

A modern, full-stack text editor built with React, Tailwind CSS, and Node.js/Express. Create, upload, edit, and save .txt files with a beautiful dark mode interface.

## 🚀 Features

- **Create** new text files
- **Upload** existing .txt files
- **Edit** text in real-time with monospace font
- **Save** files to the backend server
- **Download** edited files as .txt
- **Dark Mode** toggle with smooth transitions
- **Persistent** theme preference (localStorage)
- **Responsive** design for desktop and mobile

## 📁 Project Structure

```
Web Based Text Editor/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Editor.jsx
│   │   │   ├── Toolbar.jsx
│   │   │   └── ThemeToggle.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
├── server/
│   ├── index.js
│   ├── uploads/ (created automatically)
│   └── package.json
└── README.md
```

## 🛠️ Tech Stack

### Frontend
- React 18 (functional components + hooks)
- Tailwind CSS 3.4
- Vite (build tool)

### Backend
- Node.js
- Express.js
- Multer (file upload handling)
- CORS enabled

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup Steps

1. **Clone or navigate to the project directory**
   ```bash
   cd "Web Based Text Editor"
   ```

2. **Install Frontend Dependencies**
   ```bash
   cd client
   npm install
   ```

3. **Install Backend Dependencies**
   ```bash
   cd ../server
   npm install
   ```

## 🚀 Running the Application

### Development Mode

You'll need to run both the frontend and backend servers:

**Terminal 1 - Backend Server:**
```bash
cd server
npm run dev
```
The backend will run on `http://localhost:5000`

**Terminal 2 - Frontend Server:**
```bash
cd client
npm run dev
```
The frontend will run on `http://localhost:3000`

### Production Build

**Build Frontend:**
```bash
cd client
npm run build
```

**Start Backend (Production):**
```bash
cd server
npm start
```

## 📡 API Endpoints

### POST `/api/save`
Save text content as a .txt file on the server.

**Request Body:**
```json
{
  "filename": "myfile.txt",
  "content": "File content here..."
}
```

**Response:**
```json
{
  "success": true,
  "filename": "myfile.txt",
  "message": "File saved successfully"
}
```

### POST `/api/upload`
Upload an existing .txt file.

**Request:** FormData with `file` field

**Response:**
```json
{
  "success": true,
  "filename": "uploaded.txt",
  "content": "File content...",
  "message": "File uploaded successfully"
}
```

### GET `/api/download/:filename`
Download a saved file from the server.

**Example:** `GET /api/download/myfile.txt`

### GET `/api/health`
Health check endpoint.

## 🎨 Components

### App.jsx
Main application component managing state and coordinating between components.

### Editor.jsx
Text editor component with monospace font and dark mode support.

### Toolbar.jsx
Toolbar with buttons for New, Upload, Save, and Download actions.

### ThemeToggle.jsx
Dark mode toggle switch with smooth animations and icon transitions.

## 🌙 Dark Mode

- Toggle switch in the header (top-right)
- Smooth transitions between themes
- Preference saved in localStorage
- Automatically restores on page reload
- Eye-friendly dark colors (no pure black)

## 📝 Usage

1. **Create New File:** Click "New File" to start with a blank editor
2. **Upload File:** Click "Upload File" to select and load a .txt file
3. **Edit:** Type directly in the editor area
4. **Save:** Click "Save" to save the file to the server
5. **Download:** Click "Download" to download the file to your local machine
6. **Toggle Theme:** Use the toggle switch in the header to switch between light and dark modes

## 🔒 Security Features

- File type validation (.txt only)
- Filename sanitization
- Path traversal protection
- File size limits (10MB)

## 📱 Responsive Design

The application is fully responsive and works seamlessly on:
- Desktop computers
- Tablets
- Mobile devices

## 🐛 Troubleshooting

**Port Already in Use:**
- Change the port in `client/vite.config.js` (frontend)
- Change `PORT` in `server/index.js` (backend)

**CORS Errors:**
- Ensure backend is running before starting frontend
- Check that proxy is configured in `vite.config.js`

**File Upload Issues:**
- Ensure `server/uploads/` directory exists (created automatically)
- Check file size (max 10MB)
- Verify file is .txt format

## 📄 License

© 2026 Prashant Sharma. All rights reserved.

## 🙏 Acknowledgments

Built with React, Tailwind CSS, Express.js, and modern web technologies.
