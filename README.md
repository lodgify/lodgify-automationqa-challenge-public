# QA Automation Challenge

Welcome! This repo contains the setup for your upcoming technical interview. Please follow the steps below **before the interview** to make sure everything is working on your machine.

You do not need to write any code yet — the challenge details will be shared with you at the start of the session.

---

## Before the Interview — Setup

### Prerequisites

- Node.js 18+
- npm 9+

### 1. Install dependencies

```bash
cd app
npm install
```

### 2. Start the application

This single command starts both the Express API (port 3000) and the React frontend (port 5173):

```bash
npm run dev
```

Visit **http://localhost:5173** and confirm the product list loads correctly.

### 3. Verify Cypress opens

With the app running, open a second terminal and run:

```bash
cd app
npm run cy:open
```

Cypress should launch. Select **E2E Testing** and confirm a browser option is available. You do not need to run any tests — just make sure it opens without errors.

Once all three steps work, you are ready for the interview.

---

## What to Expect

The interview consists of two independent challenges. You will be walked through both at the start of the session.

### Challenge 1 — JavaScript OOP

You will work inside the `oop-challenge/` directory. The task involves implementing a set of JavaScript classes and a function. A test file will be provided — you will know your implementation is correct when all tests pass.

```bash
node --test oop-challenge/challenge.test.js
```

### Challenge 2 — Cypress E2E

You will write an end-to-end test for the running application inside `app/cypress/e2e/`.

The interviewer will walk you through the exact steps at the start of the session.

---

If you run into any setup issues before the interview, please reach out so we can help you get unblocked in time.
