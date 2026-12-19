# Job Application Tracker

A MERN application for saving job applications, updating their status, and filtering the application list.

## Run locally

### Backend

1. Open a terminal in the `backend` folder.
2. Run `npm install`.
3. Create a `.env` file with your MongoDB connection string and `PORT=5001`.
4. Run `node index.js`.

### Frontend

1. Open a second terminal in the `frontend` folder.
2. Run `npm install`, then `npm run dev`.
3. Open the local URL shown in the terminal.

## Code0 usage

### Backend error handling

- **Task:** Show a clear message when the backend is unavailable.
- **What Code0 did:** Updated the frontend to display an error when it could not reach the backend.
- **Manual test:** Stopped the backend and refreshed the tracker. The page displayed “Could not reach the backend. Make sure the server is running.”
- **Result:** Restarted the backend and refreshed the page. Both saved applications appeared again.