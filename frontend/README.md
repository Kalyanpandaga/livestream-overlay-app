# Livestream Overlay App - Frontend

A modern React-based frontend application for managing livestream overlays with real-time video playback and overlay management.

## 🚀 Features

- **HLS Video Streaming**: Support for HLS streams with low latency playback
- **Text Overlays**: Add and edit dynamic text overlays on your stream
- **Image Overlays**: Upload and position logo overlays
- **Drag & Drop**: Intuitive drag and resize functionality for overlays
- **Real-time Updates**: Overlay changes reflect immediately on the video
- **Backend Integration**: CRUD operations connected to Flask + MongoDB API

## 🛠️ Tech Stack

- **React 19** - Latest React with modern hooks and features
- **Vite 7** - Fast build tool and development server
- **Tailwind CSS 4** - Utility-first CSS framework
- **HLS.js** - HLS video streaming library
- **React-Rnd** - Draggable and resizable components
- **React Icons** - Modern icon library

## 📁 Project Structure

```
frontend/
├── src/
│   ├── assets/           # Images, logos, static files
│   ├── components/       # Reusable UI components
│   │   ├── VideoPlayer.jsx
│   │   ├── OverlayItem.jsx
│   │   ├── OverlayForm.jsx
│   │   └── OverlayList.jsx
│   ├── features/         # Feature-specific components
│   │   ├── video/        # Video player components
│   │   └── overlays/     # Overlay management
│   ├── hooks/            # Custom React hooks
│   │   └── useOverlays.js
│   ├── pages/            # Page components
│   │   └── LandingPage.jsx
│   ├── services/         # API services
│   │   └── apiService.js
│   ├── styles/           # Global styles
│   ├── App.jsx           # Main app component
│   └── main.jsx          # App entry point
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. **Navigate to the frontend directory:**

   ```bash
   cd frontend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Set API URL (optional for local dev defaults to http://localhost:5001):**

   ```bash
   # frontend/.env.local
   VITE_API_URL=http://localhost:5001
   ```

4. **Start development server:**

   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🎯 Usage

### Adding Overlays

1. **Text Overlay:**

   - Click "Add Overlay" button
   - Select "Text" type
   - Enter your text content
   - Click "Add Overlay"

2. **Image Overlay:**

   - Click "Add Overlay" button
   - Select "Image" type
   - Upload an image file
   - Click "Add Overlay"

### Managing Overlays

- **Drag & Resize**: Click and drag overlays to reposition, drag corners to resize
- **Edit**: Hover over an overlay and click the edit button (✏️)
- **Delete**: Hover over an overlay and click the delete button (🗑️)
- **Select**: Click on an overlay in the list to highlight it

### Video Controls

- **Play/Pause**: Click the play/pause button
- **Volume**: Use the volume slider
- **Stream URL**: Enter a new HLS stream URL or use the demo stream

## 🔌 Backend Integration

The app is integrated with the Flask backend API. Update the API base URL using `VITE_API_URL` if needed.

### API Endpoints

- `GET /api/overlays` - Fetch all overlays (paginated)
- `POST /api/overlays` - Create new overlay
- `PUT /api/overlays/:id` - Update overlay
- `DELETE /api/overlays/:id` - Delete overlay

## 🎨 Customization

### Styling

- Modify Tailwind classes in components
- Update global styles in `src/index.css`
- Customize Tailwind config in `tailwind.config.js`

### Overlay Types

- Add new overlay types in `OverlayForm.jsx`
- Extend overlay rendering in `OverlayItem.jsx`

## 🐛 Troubleshooting

### Common Issues

1. **Video not loading:**

   - Check if the HLS stream URL is valid
   - Ensure the stream is accessible from your network
   - Try the demo stream first

2. **Overlays not appearing:**

   - Check browser console for errors
   - Verify that the backend is running and `VITE_API_URL` is correct
   - Ensure components are properly imported

3. **Build errors:**

   - Clear `node_modules` and reinstall
   - Check Node.js version compatibility
   - Verify all dependencies are installed

### Development Tips

- Use browser dev tools to inspect overlay positioning
- Check React DevTools for component state
- Monitor network tab for API calls

## 📱 Responsive Design

The app is fully responsive and works on:

- Desktop (recommended for overlay management)
- Tablet
- Mobile (basic functionality)

## 🔒 Security Notes

- File uploads are currently client-side only
- No authentication implemented
- Implement proper security measures when deploying

## 🚀 Deployment

### Build and Deploy

1. **Build the app:**

   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to your hosting service

### Environment Variables

- `VITE_API_URL` - Backend API URL

## 🤝 Contributing

1. Follow the existing code structure
2. Use consistent naming conventions
3. Add proper error handling
4. Test overlay functionality thoroughly
5. Ensure responsive design works

## 📄 License

This project is part of a Full Stack Developer assignment.

---

**Happy Streaming! 🎥✨**
