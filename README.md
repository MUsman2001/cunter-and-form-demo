# React Counter & Form Handling App
This project is a functional React application built using Vite. It was developed as a demo assignment to demonstrate state management, event handling, and form processing in React.

# Project Overview
The application consists of two main features:
Simple Counter: A real-time counter with Increment, Decrement, and Reset functionality.
Form Handling: A user-friendly form that captures input (Name, Email, and Message), manages local state, and handles submission with basic validation.

# Key Features
1. Counter with Logic
Component Separation: The UI buttons are isolated in a separate Buttons.jsx component to follow the DRY (Don't Repeat Yourself) principle.
State Management: Uses React useState to manage the count in the parent component (App.jsx) and passes functions as props.
Non-Negative Constraint: The decrement logic is programmed to stop at 0, ensuring the counter never displays a negative number.
2. Form Handling
Controlled Components: Input fields are tied to the React state.
Event Handling: Uses onSubmit to process data and prevent default page refreshes.

# Tech Stack
Framework: React (Functional Components & Hooks)
Build Tool: Vite (for fast development and optimized bundling)
Styling: CSS3
Language: JavaScript (ES6+)

# Project Creation
Command Used: npm create vite@latest counter-and-form-handling-app -- --template React

# GitHub Push:
Commands Used:
it init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/counter-form-demo.git
git push -u origin main

# Usage Guidelines
For running the Application start the development server: npm run dev
Open your browser and navigate to: http://localhost:5173
1. Using the Counter:
Click the "+" button to increase the count
Click the "-" button to decrease the count
Click "Reset" to return count to zero
The counter value persists while you interact with the form
2. Using the Form
Enter your name in the first input field
Enter your email in the second input field
Click the "Submit" button
An alert will display:
Current counter value
Your entered name
Your entered email
