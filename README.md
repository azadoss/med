# Contract Analysis YT

## Overview

This repository contains two main parts:

- **Client:** A Next.js application located in the `/client` folder.
- **Server:** An Express server written in TypeScript located in the `/server` folder.

## Prerequisites

- Node.js (version >= 14)
- npm or yarn
- Docker (for MongoDB via Docker Compose)

## Setup Instructions

### 1. Server Setup

1. Open a terminal in the `/server` directory.
2. Install dependencies:
    ```bash
    npm install
    # or
    yarn install
    ```
3. For development, run:
    ```bash
    npm run dev
    ```
   This uses nodemon to watch for changes in the `/src` folder and executes `ts-node src/app.ts`.
4. To build the server for production:
    ```bash
    npm run build
    ```
5. To start the production server after building:
    ```bash
    npm start
    ```
   This runs `ts-node dist/app.js`, so ensure your build output is placed in the `dist` folder.

### MongoDB Setup with Docker Compose

If you don't have a local MongoDB instance, you can use Docker Compose to run one:
1. Make sure Docker is installed on your machine.
2. In the project's root directory, run:
    ```bash
    docker-compose up -d mongodb
    ```
   This command will start a MongoDB container in detached mode.
3. Ensure your server's environment variables (`.env`) are set to connect to the MongoDB instance (e.g., `MONGO_URI=mongodb://localhost:27017/your-database`).

### 2. Client Setup

1. Open a terminal in the `/client` directory.
2. Install dependencies:
    ```bash
    npm install
    # or
    yarn install
    ```
3. To start the Next.js development server:
    ```bash
    npm run dev
    ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

## Project Structure

- `/client`  
  Contains the Next.js application code.

- `/server`  
  Contains the Express server code with the main entry point in `src/app.ts` ([server/package.json](server/package.json)).

## Environment Variables

Both `client` and `server` directories utilize a `.env` file for configuration. Ensure that you set up these environment variables as needed before running the project.