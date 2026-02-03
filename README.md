# Feedback Collector

A full-stack web application for collecting and managing user feedback with filtering, liking, and deletion capabilities.

## Tech Stack

- **Frontend**: React.js with Tailwind CSS
- **Backend**: Node.js with Express.js
- **Database**: MongoDB
- **Architecture**: Single repository structure

## Features

- ✅ Submit feedback with name, email, and message
- ✅ Form validation (frontend and backend)
- ✅ View all feedback entries with timestamps
- ✅ Like feedback entries
- ✅ Delete feedback entries with confirmation
- ✅ Filter feedback by keyword (searches name and email)
- ✅ Filter feedback by date range
- ✅ Combine keyword and date range filters
- ✅ Real-time feedback count display
- ✅ Responsive design

## Project Structure

```
feedback-collector/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── FeedbackForm.js      # Form component for submitting feedback
│   │   │   ├── FeedbackList.js      # List component with filtering
│   │   │   └── FeedbackItem.js      # Individual feedback item display
│   │   ├── pages/
│   │   │   └── HomePage.js          # Main page component
│   │   ├── services/
│   │   │   └── FeedbackService.js   # API service functions
│   │   ├── utils/
│   │   ├── App.js                   # Root App component
│   │   ├── index.js                 # Entry point
│   │   └── index.css                # Global styles with Tailwind
│   ├── public/
│   │   └── index.html               # HTML template
│   ├── package.json
│   ├── tailwind.config.js           # Tailwind CSS configuration
│   └── postcss.config.js            # PostCSS configuration
├── backend/
│   ├── routes/
│   │   └── feedbackRoutes.js        # API route definitions
│   ├── models/
│   │   └── Feedback.js              # MongoDB schema/model
│   ├── controllers/
│   │   └── feedbackController.js    # Business logic handlers
│   ├── config/
│   │   └── db.js                    # MongoDB connection
│   ├── server.js                     # Express server setup
│   ├── package.json
│   └── .env.example                  # Environment variables template
├── README.md
└── .gitignore
```

## Installation Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn package manager

### Step 1: Clone Repository

```bash
git clone <repository-url>
cd feedback-collector
```

### Step 2: Install Frontend Dependencies

```bash
cd frontend
npm install
cd ..
```

### Step 3: Install Backend Dependencies

```bash
cd backend
npm install
cd ..
```

### Step 4: Setup MongoDB Connection

1. Create a MongoDB database (local or MongoDB Atlas)
2. Get your MongoDB connection string

### Step 5: Environment Variables

**Backend** - Create `backend/.env` file:

```env
MONGODB_URI=your_mongodb_connection_string
PORT=5000
```

Example MongoDB URI formats:
- Local: `mongodb://localhost:27017/feedback-collector`
- Atlas: `mongodb+srv://username:password@cluster.mongodb.net/feedback-collector`

**Frontend** - Create `frontend/.env` file:

```env
REACT_APP_API_URL=http://localhost:5000
```

## How to Run

### Start Backend Server

```bash
cd backend
npm start
```

The backend server will run on `http://localhost:5000`

For development with auto-reload:
```bash
npm run dev
```

### Start Frontend Development Server

Open a new terminal window:

```bash
cd frontend
npm start
```

The frontend will run on `http://localhost:3000` and automatically open in your browser.

## API Endpoints

### Base URL
`http://localhost:5000/api/feedback`

### Endpoints

#### Create Feedback
- **POST** `/api/feedback`
- **Body**: 
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "message": "This is my feedback message"
  }
  ```
- **Response**: Created feedback object

#### Get All Feedback
- **GET** `/api/feedback`
- **Response**: Array of all feedback entries

#### Filter Feedback
- **GET** `/api/feedback/filter`
- **Query Parameters**:
  - `keyword` (optional): Search term for name or email
  - `startDate` (optional): Start date (YYYY-MM-DD)
  - `endDate` (optional): End date (YYYY-MM-DD)
- **Example**: `/api/feedback/filter?keyword=john&startDate=2025-01-01&endDate=2025-01-31`
- **Response**: Array of filtered feedback entries

#### Like Feedback
- **PATCH** `/api/feedback/:id/like`
- **Response**: Updated feedback object with incremented likes

#### Delete Feedback
- **DELETE** `/api/feedback/:id`
- **Response**: Success message

## Database Schema

```javascript
{
  name: String (required, min 2 characters),
  email: String (required, valid email format),
  message: String (required, min 10 characters),
  likes: Number (default: 0),
  createdAt: Date (auto-generated timestamp)
}
```

## Validation Rules

### Frontend & Backend Validation

- **Name**: Required, minimum 2 characters
- **Email**: Required, valid email format
- **Message**: Required, minimum 10 characters

## Folder Structure Explanation

- **frontend/src/components/**: Reusable React components
- **frontend/src/pages/**: Page-level components
- **frontend/src/services/**: API service functions for backend communication
- **backend/routes/**: Express route definitions
- **backend/models/**: MongoDB Mongoose schemas
- **backend/controllers/**: Request handlers with business logic
- **backend/config/**: Configuration files (database, etc.)

## Development Notes

- Backend runs on port 5000
- Frontend runs on port 3000
- CORS is enabled for frontend-backend communication
- All filtering happens on the backend
- Form validation occurs on both frontend and backend
- No placeholder text or example values in form fields

## License

ISC
# feedback
