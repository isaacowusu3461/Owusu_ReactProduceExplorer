import React, { Component } from 'react';
import HelloWorld from './HelloWorld';
import Counter from './Counter';
import List from './List';
import './App.css';

// Produce data passed to the List component.
const produce = [
    { name: 'Apple', type: 'Fruit' },
    { name: 'Banana', type: 'Fruit' },
    { name: 'Orange', type: 'Fruit' },
    { name: 'Mango', type: 'Fruit' },
    { name: 'Grapes', type: 'Fruit' },
    { name: 'Pineapple', type: 'Fruit' },
    { name: 'Carrot', type: 'Vegetable' },
    { name: 'Broccoli', type: 'Vegetable' },
    { name: 'Spinach', type: 'Vegetable' },
    { name: 'Potato', type: 'Vegetable' },
    { name: 'Cabbage', type: 'Vegetable' },
    { name: 'Cucumber', type: 'Vegetable' }
];

class App extends Component {
    render() {
        return (
            <main className="App">
                <header className="app-header">
                    <p className="course-label">
                        CW-06: JavaScript - React
                    </p>

                    <h1>React Produce Explorer</h1>

                    <p>
                        Explore React components, state, props,
                        and interactive filtering.
                    </p>
                </header>

                {/* Module 1: Reusable JSX component */}
                <section className="component-card">
                    <span className="module-label">
                        Module 1 - JSX Basics
                    </span>

                    <HelloWorld />

                    <p>
                        My first reusable React class component.
                    </p>
                </section>

                {/* Module 2: State and event handling */}
                <section className="component-card">
                    <span className="module-label">
                        Module 2 - State and Events
                    </span>

                    <Counter />
                </section>

                {/* Module 3: Passing data through props */}
                <section className="component-card">
                    <span className="module-label">
                        Module 3 - Lists and Props
                    </span>

                    <h2>Produce Inventory</h2>

                    <p>
                        Explore the available fruits and vegetables.
                    </p>

                    <div className="inventory-summary">
                        Total items: {produce.length}
                    </div>

                    <List items={produce} />
                </section>
            </main>
        );
    }
}

export default App;