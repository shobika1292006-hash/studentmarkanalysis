# Student Marks Calculator

A beginner-friendly JavaScript application for calculating and displaying student marks. This project demonstrates core web development concepts including HTML, CSS, Vanilla JavaScript (DOM manipulation), and unit testing with Jest.

## Project Structure

- `index.html`: The user interface structure and internal CSS styling.
- `app.js`: Contains both the business logic (calculations, validation) and UI logic (DOM events).
- `test.js`: Unit tests written using Jest to verify the business logic.
- `package.json`: Project configuration and dependency management.

## Features

- Accept student name and three separate marks (0-100).
- Validate all inputs (checks for empty fields, non-numeric values, and valid ranges).
- Calculate total marks and average.
- Assign a grade based on the average (A: >=90, B: >=80, C: >=70, D: >=60, F: <60).
- Clean, responsive UI with error handling.

## Requirements

To run the application and its tests, you will need to have [Node.js](https://nodejs.org/) installed on your machine.

## Instructions

### 1. Install Dependencies
Open your terminal in the project directory and run the following command to install the necessary packages (including Jest for testing):

```bash
npm install
```

### 2. Run the Unit Tests
To verify the business logic, you can execute the Jest test suite by running:

```bash
npm test
```
This will run the tests defined in `test.js` against the exported functions in `app.js`.

### 3. Run the Application
To run the web application locally, use the start script:

```bash
npm start
```
This command uses `npx serve .` to start a local development server. Once running, open the URL provided in the terminal (usually `http://localhost:3000`) in your web browser to use the calculator.

Alternatively, because the app uses Vanilla JavaScript and HTML, you can also just open `index.html` directly in any web browser.

## Clean Coding Practices Used
- **Separation of Concerns:** Business logic functions (calculations, validation) are separated from the UI logic (DOM updates).
- **Modularity:** Functions are exported so they can be independently unit tested.
- **Error Handling:** Inputs are validated before processing to prevent incorrect calculations or application crashes.
- **Comments:** Code is documented using comments to explain the purpose of functions and logical blocks.
