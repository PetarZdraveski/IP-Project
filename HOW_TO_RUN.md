# How to Run the Fitness Progress Tracker

## Important: You Need TWO Terminal Windows!

This application requires TWO servers running at the same time:
1. **Backend Server** (json-server) - Stores your data
2. **Frontend Server** (Angular) - The website you see in the browser

## Step-by-Step Instructions

### Step 1: Start the Backend Server

1. Open a **Terminal** or **PowerShell** window
2. Navigate to your project folder:
   ```powershell
   cd "C:\Users\igorz\IP Project 5761\IP-Project"
   ```
3. Run this command:
   ```powershell
   npm run server
   ```
4. You should see:
   ```
   \{^_^}/ hi!
   Loading db.json
   Done
   Resources
   http://localhost:3000/entries
   ...
   ```
5. **Keep this terminal window open!** Don't close it.

### Step 2: Start the Frontend Server

1. Open a **NEW Terminal** or **PowerShell** window (keep the first one running!)
2. Navigate to your project folder again:
   ```powershell
   cd "C:\Users\igorz\IP Project 5761\IP-Project"
   ```
3. Run this command:
   ```powershell
   npm start
   ```
   or
   ```powershell
   ng serve
   ```
4. Wait for it to compile (this takes a minute or two)
5. You should see:
   ```
   ** Angular Live Development Server is listening on localhost:4200 **
   ```

### Step 3: Open in Browser

1. Open your web browser
2. Go to: **http://localhost:4200**
3. You should see your Fitness Progress Tracker website!

## Why Do I Need Two Servers?

- **Backend (localhost:3000)**: This is like a database. It stores all your fitness data in the `db.json` file. It's a mock API server called "json-server".

- **Frontend (localhost:4200)**: This is your website. When you click "Save Progress", it sends the data to the backend server.

- **They work together**: The frontend asks the backend to save/load data, and the backend handles the storage.

## Troubleshooting

**Error: "Failed to add progress"**
- Make sure the backend server (Step 1) is still running
- Check that you see "Resources http://localhost:3000/entries" in the backend terminal
- Make sure both terminals are in the correct folder

**Error: "Cannot GET /"**
- Make sure the frontend server (Step 2) is running
- Wait for compilation to finish before opening the browser

**Port already in use**
- Close other applications using ports 3000 or 4200
- Or change the ports in the configuration files

## Quick Visual Guide

```
Terminal 1 (Backend):          Terminal 2 (Frontend):
┌─────────────────────┐       ┌─────────────────────┐
│ npm run server      │       │ npm start           │
│                     │       │                     │
│ Running on :3000    │       │ Running on :4200    │
│                     │       │                     │
│ [Keep this open!]   │       │ [Keep this open!]   │
└─────────────────────┘       └─────────────────────┘
         │                              │
         └──────────┬───────────────────┘
                    │
              Browser: localhost:4200
```

## That's It!

Once both servers are running, you can:
- Add progress entries
- View your statistics
- See your charts

Remember: **Keep both terminal windows open while using the app!**

