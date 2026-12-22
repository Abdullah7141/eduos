# Eduos - Interactive Educational Platform

A modern educational platform that connects educators and learners through interactive classes and Zoom meetings.

## Features

- User authentication (Educator/Learner roles)
- Interactive class scheduling
- Zoom meeting integration
- Class upvoting system
- Modern UI with animations (GSAP, Three.js)
- Smooth scrolling (Locomotive Scroll)

## Tech Stack

- Frontend: React.js, TypeScript, Tailwind CSS
- Backend: Firebase (Authentication, Firestore, Storage)
- Animations: GSAP, Three.js
- Scrolling: Locomotive Scroll
- Video: Zoom SDK

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a Firebase project and add your configuration
4. Start the development server:
   ```bash
   npm start
   ```

## Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/         # Page components
├── hooks/         # Custom React hooks
├── context/       # React context providers
├── services/      # Firebase and API services
├── types/         # TypeScript type definitions
├── utils/         # Utility functions
└── assets/        # Static assets
```

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```
REACT_APP_FIREBASE_API_KEY=your_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_auth_domain
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_storage_bucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
REACT_APP_ZOOM_SDK_KEY=your_zoom_sdk_key
```

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a new Pull Request
