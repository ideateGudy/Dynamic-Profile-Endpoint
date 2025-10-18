# HNG Backend Wizards Stage 0 Task: Dynamic Profile Endpoint (/me)

This repository contains the solution for the HNG Backend Wizards Stage 0 task, which involves creating a dynamic profile endpoint (GET /me). I'll be using TypeScript and Express.

The endpoint integrates with the Cat Facts API to provide real-time cat facts.

🚀 Setup and Run Instructions
Follow these steps to set up and run the application locally.

1. Prerequisites
   Ensure you have the following installed on your system:

Node.js (LTS version recommended)

npm (Node Package Manager)

2. Clone the Repository

```Bash

git clone https://github.com/ideateGudy/Dynamic-Profile-Endpoint.git
cd Dynamic-Profile-Endpoint
```

3. Install Dependencies
   This command installs both production dependencies (express, axios, dotenv, etc.) and development dependencies (typescript, ts-node, nodemon, etc.).

```Bash
npm install
```

4. Environment Variables

Create a file named `.env` in the root directory of the project and add the following configuration. |

`.env file content`

```bash
PORT=3000
NODE_ENV=development
CATFACT_BASE_URL=https://catfact.ninja
```

5. Running the Application

- Run locally in development mode:

```bash
npm run dev
```

`Runs the server using ts-node and nodemon. It automatically restarts the server on file changes.`
The server will start at <http://localhost:3000> (or the port specified in your .env file).

🧪 Testing the Endpoint

- Endpoint Details

- `Method: GET`

URL: <http://localhost:3000/me>

Expected Successful Response
Use tools like Postman, Insomnia, or cURL to test the endpoint. A successful response will return an HTTP/1.1 200 OK status and strictly follow the required JSON format.

Example cURL Test:

```Bash
curl -i http://localhost:3000/me
```

Example JSON Output (Dynamic values will vary):

```JSON
{
"status": "success",
"user": {
  "email": "azonubigoodnews@gmail.com",
  "name": "Goodnews Azonubi",
  "stack": "Nodejs/Express/Typescript"
  },
"timestamp": "2025-10-18T10:43:33.791Z",
"fact": "A tiger's stripes are like fingerprints"
}
```
