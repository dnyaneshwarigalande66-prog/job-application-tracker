# Job Application Tracker

A MERN web application for keeping track of job applications in one place. Users can save application details, update their progress, and filter the list by status.

## Features

- Add a company name, job title, application date, status, and optional notes.
- Load saved applications automatically when the page opens.
- Update an application's status to Applied, Interview, Offer, or Rejected.
- Filter applications by status or view all applications.
- Confirm before deleting an application.
- Display an error message when the backend is unavailable.

## Technologies

| Layer | Technology |
| Frontend | React, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |

## Application architecture

React frontend → Express API → Mongoose → MongoDB Atlas

The frontend sends HTTP requests to the Express API. The backend handles the requests and uses Mongoose to read and write application records in MongoDB.

## Setup and installation

### Prerequisites

- Node.js and npm
- A MongoDB database and connection string

### 1. Set up the backend

From the project root, run:

```bash
cd backend
npm install
```

Create a `.env` file inside `backend`. Add `PORT=5001` and the MongoDB connection string using the environment variable name referenced in `backend/index.js`.

Keep `.env` private. Do not commit it to Git.

Start the backend:

```bash
node index.js
```

### 2. Set up the frontend

Open a second terminal in the project root and run:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL shown in the terminal, usually `http://localhost:5173/`. Keep both terminals running.

## Testing

- Created and retrieved an application through the API.
- Updated an application's status and deleted a test application.
- Stopped the backend and refreshed the tracker. The page displayed a connection error.
- Restarted the backend and refreshed the tracker. Both saved applications appeared again.

## Known limitations

- After saving an application, users can change its status but cannot edit the company name, job title, date, or notes.
- The frontend uses a local API URL on port 5001.

## Screenshots

![Job Application Tracker dashboard](screenshots/tracker.png)


## AI development experience — Code0

### 1. Filter applications by status

- **How Code0 helped:** Assisted with the status filter in the React interface.
- **Independent verification:** I created a sample application for Oasis Infobyte and changed its status to Interview using the backend API.
- **Outcome:** The API returned the updated status. I still need to verify that the Interview filter shows only matching applications.

### 2. Load saved applications automatically

- **How Code0 helped:** Assisted with loading applications when the React component first rendered.
- **Independent verification:** I refreshed the tracker after restarting the backend.
- **Outcome:** Both saved applications appeared without clicking Load applications.

### 3. Handle an unavailable backend

- **How Code0 helped:** Updated the frontend to display a clear message when it could not reach the backend.
- **Independent verification:** I stopped the backend and refreshed the tracker. I then restarted the backend and refreshed again.
- **Outcome:** The page displayed “Could not reach the backend. Make sure the server is running.” After the restart, both saved applications appeared.