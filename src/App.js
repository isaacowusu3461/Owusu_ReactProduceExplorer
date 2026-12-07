import React, { Component } from 'react';
import HelloWorld from './HelloWorld';
import Counter from './Counter';
import FilteredList from './FilteredList';
import './App.css';

// Original produce data shared with FilteredList.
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

                {/* Modules 3 and 4: Props and combined filtering */}
                <section className="component-card">
                    <span className="module-label">
                        Modules 3 &amp; 4 - Lists, Props and Filtering
                    </span>

                    <FilteredList items={produce} />
                </section>
            </main>
        );
    }
}

export default App;