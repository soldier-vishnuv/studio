# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.

## Running Locally (Offline Development)

To run this project on your local machine, you'll need to have Node.js and npm installed.

### 1. Install Dependencies

First, navigate to the project's root directory in your terminal and install the necessary packages:

```bash
npm install
```

### 2. Run the Development Servers

This project uses Next.js for the frontend and Genkit for the AI backend. You'll need to run both concurrently in separate terminal windows.

**Terminal 1: Start the Next.js App**

```bash
npm run dev
```

This will start the main application. You can view it in your browser at `http://localhost:9002`.

**Terminal 2: Start the Genkit AI Server**

```bash
npm run genkit:dev
```

This starts the local server for the AI flows, which the Next.js app will call.

With both servers running, the application will be fully functional on your local machine.
