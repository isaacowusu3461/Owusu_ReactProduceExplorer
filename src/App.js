import React, { Component } from 'react';
import HelloWorld from './HelloWorld';
import Counter from './Counter';
import './App.css';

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
            </main>
        );
    }
}

export default App;