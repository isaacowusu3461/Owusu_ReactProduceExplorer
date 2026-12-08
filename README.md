# React Produce Explorer

## Student Information

- Name: Isaac Owusu
- Course: CSC 6370 - Web Programming
- Assignment: CW-06 JavaScript - React
- Date: December 7, 2026

## Project Overview

React Produce Explorer is an interactive web application
developed using React class components.

The application demonstrates JSX, component reusability,
state management, event handling, props, list rendering,
component composition, and combined filtering.

Users can interact with a counter, browse a produce
inventory, search for produce by name, and filter items
by category.

## Live Application

https://isaacowusu3461.github.io/Owusu_ReactProduceExplorer/

## GitHub Repository

https://github.com/isaacowusu3461/Owusu_ReactProduceExplorer

## Features

- Reusable HelloWorld component
- Interactive counter starting at 5
- Counter increment using functional setState
- Inventory containing 12 produce items
- Six fruits and six vegetables
- Case-insensitive substring searching
- Fruit, Vegetables, and All category options
- Combined search and category filtering
- Dynamic inventory results count
- Empty-results feedback
- Responsive layout
- Keyboard-accessible controls
- Custom CSS styling

## Technologies Used

- React 16.14.0
- React DOM 16.14.0
- React Bootstrap 0.32.4
- Bootstrap 3.4.1
- JavaScript
- JSX
- HTML
- CSS
- Create React App
- React Testing Library 12.1.5
- Git and GitHub
- GitHub Pages

## Project Structure

    react-produce-explorer/
    |
    |-- public/
    |
    |-- src/
    |   |-- App.js
    |   |-- App.css
    |   |-- App.test.js
    |   |-- HelloWorld.jsx
    |   |-- Counter.jsx
    |   |-- List.jsx
    |   |-- FilteredList.jsx
    |   |-- index.js
    |   |-- setupTests.js
    |
    |-- package.json
    |-- package-lock.json
    |-- README.md
    |-- TEST_LOG.md

## Component Descriptions

### HelloWorld

Displays the Hello World! heading using a reusable
React class component.

### Counter

Manages the current count using React state.
The counter starts at 5 and increases by one each
time the Increment button is clicked.

Functional setState updates are used because the
new count depends on the previous count.

### List

Receives produce items through props and displays
them using the map() method.

Unique produce names are used as stable keys.
The component also displays an appropriate message
when no matching items are available.

### FilteredList

Manages the search text and selected produce
category using React state.

The component performs case-insensitive substring
matching and category filtering.

Both filtering conditions must be satisfied before
an item is displayed.

The All option bypasses the category condition
without removing the search condition.

Matching produce items are passed to List through
props.

### App

Acts as the root component and provides the
original produce inventory.

App integrates HelloWorld, Counter, and FilteredList.
FilteredList renders List as its child component.

## Component Hierarchy

    App
    |-- HelloWorld
    |-- Counter
    |-- FilteredList
        |-- List

## Installation and Setup

Clone the repository:

    git clone https://github.com/isaacowusu3461/Owusu_ReactProduceExplorer.git

Navigate to the project directory:

    cd Owusu_ReactProduceExplorer

Install the dependencies:

    npm ci

Start the development server:

    npm start

Open the application in a browser:

    http://localhost:3000

## Running Automated Tests

Run the complete automated test suite:

    npm test -- --watchAll=false

The application contains 34 automated tests covering
component rendering, state updates, props, list
rendering, and combined filtering.

Final automated test results:

- Test suites passed: 1
- Tests passed: 34
- Tests failed: 0

## Production Build

Generate the production build:

    npm run build

The compiled application is generated inside the
build directory.

## Deployment

The application is deployed using GitHub Pages.

The homepage property in package.json specifies
the correct GitHub Pages project URL.

To deploy an updated version:

    npm run deploy

The production build is published to the gh-pages
branch.

## Testing Summary

A total of 91 verification checks were completed
successfully across ten development, testing,
learning hub, reflection, and deployment phases.

Testing included:

- Component rendering
- Counter state management
- Props and list rendering
- Case-insensitive searching
- Category filtering
- Combined filtering
- Empty-results handling
- Responsive layouts
- Keyboard accessibility
- Production build verification
- GitHub Pages deployment
- Live application functionality

Detailed test results are available in TEST_LOG.md.

## Learning Hub Activities

- Component modules completed: 5 of 5
- Interactive challenges completed: 5 of 5
- Required reflections completed: 5 of 5

The reflection responses were downloaded separately
for assignment submission.



