## VoiceSeva
Your Voice, Your Access 🇮🇳

VoiceSeva is a multilingual, voice-based civic services assistant designed to make access to public services easier, more accessible, and user-friendly.

Our goal is to reduce language and accessibility barriers by allowing users to interact with civic service information through voice-based assistance.

## Project Overview

Accessing civic services can be challenging for people who face language barriers, digital literacy limitations, or difficulties navigating traditional online platforms.

VoiceSeva aims to simplify this experience through a voice-first, multilingual interface.

The project focuses on making digital civic services more inclusive by providing a simple and accessible conversational experience.

## Objectives
Make civic service information easier to access.
Support multilingual interactions.
Provide a user-friendly voice-based experience.
Improve digital accessibility and inclusion.
Simplify navigation of civic service information.
### Key Features
### Voice-based interaction.
### Multilingual assistance.
### Civic service information support.
### Accessible and user-friendly interface.
### Simple conversational experience.

Refer to the working prototype for the currently implemented functionality.

## Technology Stack
Technology	Purpose
React.js	Frontend development
Vite	Development server and build tool
JavaScript	Application programming
CSS	User interface styling
Docker	Application containerization
Docker Compose	Container management
Git & GitHub	Version control and collaboration
## Getting Started

VoiceSeva can be run locally using Node.js or through Docker Compose.

Option 1: Run Using Docker Compose (Recommended)

Docker Compose allows you to build and run the application inside a container without manually installing the project's Node.js dependencies on your machine.

Prerequisites
Docker Desktop installed.
Docker Engine running.
Docker Compose available.
Installation and Execution

1. Clone the repository

bash
git clone https://github.com/gaurikaushik025-cyber/VoiceSeva.git


2. Navigate to the project directory

bash
cd VoiceSeva


3. Build and start the application

bash
docker compose up --build


This command builds the Docker image and starts the application using the Docker Compose configuration.

4. Open VoiceSeva in your browser

Visit:

http://localhost:5173/

Your VoiceSeva application should now be accessible locally.

Useful Docker Commands

Start containers in detached mode

bash
docker compose up --build -d


Check running containers

bash
docker ps


View application logs

bash
docker compose logs -f


Stop and remove containers

bash
docker compose down


Rebuild the application

bash
docker compose up --build

Option 2: Run Locally Without Docker
Prerequisites
Node.js
npm
Git

1. Clone the repository

bash
git clone https://github.com/gaurikaushik025-cyber/VoiceSeva.git


2. Navigate to the project directory

bash
cd VoiceSeva


3. Install dependencies

bash
npm install


4. Start the development server

bash
npm run dev


5. Open the local URL

Visit the URL displayed in your terminal, typically:

http://localhost:5173/

## Project Structure
text
VoiceSeva/
│
├── public/
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .dockerignore
├── .gitignore
├── Dockerfile
├── docker-compose.yml
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md

## Docker Configuration

VoiceSeva uses Docker to package and run the application in a consistent containerized environment.

The project includes:

Dockerfile: Defines how the application Docker image is built.
docker-compose.yml: Defines the application service and its container configuration.
.dockerignore: Excludes unnecessary files from the Docker build context.

The application is accessible through the configured local port:

5173

Docker Compose makes it easier to build, start, and manage the application.

## Future Scope
Expand language support.
Enhance speech recognition and voice responses.
Add more civic service categories.
Improve accessibility for diverse users.
Explore integration with relevant public-service platforms.
Improve conversational capabilities and user experience.
## Project Information

Project Name: VoiceSeva

Tagline: Your Voice, Your Access

Team: Team Voice Vibe

GitHub Repository:
https://github.com/gaurikaushik025-cyber/VoiceSeva

Application URL (Local):
http://localhost:5173/

Submission: Round 2 – Working Prototype

❤️ Our Vision

We believe that access to essential information should not be limited by language or digital literacy.

With VoiceSeva, we aim to make civic information more accessible through the power of voice and technology.

Your Voice, Your Access. ❤️
