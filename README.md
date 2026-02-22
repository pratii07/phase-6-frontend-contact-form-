# Contact Form Frontend (React)

A modern React frontend for the Contact Form Collector application built with Vite.

## Features

- ⚛️ Built with React 18
- ⚡ Fast development with Vite
- 📝 Tab-based interface for submitting and viewing forms
- 🎨 Beautiful responsive design
- ✅ Form validation
- 🔄 Real-time contact list updates

## Prerequisites

- Node.js (v14 or higher)
- Backend server running on http://localhost:5000

## Installation

```bash
npm install
```

## Development

Start the development server:

```bash
npm run dev
```

The frontend will be available at `http://localhost:3000` and will automatically proxy API requests to `http://localhost:5000`.

## Building for Production

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── ContactForm.jsx      # Contact form component
│   │   ├── ContactForm.css      # Form styling
│   │   ├── ContactsList.jsx     # View submissions component
│   │   └── ContactsList.css     # Contacts list styling
│   ├── App.jsx                  # Main app component with tabs
│   ├── App.css                  # App styling
│   ├── index.jsx                # React entry point
│   └── index.css                # Global styles
├── public/
│   └── index.html               # HTML template
├── package.json                 # Dependencies
├── vite.config.js              # Vite configuration
├── .env                        # Environment variables
└── .gitignore                  # Git ignore file
```

## API Integration

The frontend communicates with the backend API at `http://localhost:5000`:

- **POST /submit-contact** - Submit a new contact form
- **GET /contacts** - Retrieve all contacts

## Environment Variables

Create or update `.env` file:

```env
VITE_API_URL=http://localhost:5000
```

## Technologies

- React 18
- Vite
- Axios (HTTP client)
- CSS3 (modern styling)

## Browser Support

Works in all modern browsers (Chrome, Firefox, Safari, Edge).

## Troubleshooting

**Backend connection error?**
- Ensure backend server is running on http://localhost:5000
- Check backend console for errors
- Verify MongoDB is running

**Port 3000 already in use?**
- Kill the process on port 3000 or edit `vite.config.js`

**Form won't submit?**
- Check browser console for errors
- Verify backend is running
- Check CORS settings on backend
