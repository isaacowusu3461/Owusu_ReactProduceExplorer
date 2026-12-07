import React, { Component } from 'react';
import HelloWorld from './HelloWorld';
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

                {/* Display the reusable HelloWorld component. */}
                <section className="component-card">
                    <span className="module-label">
                        Module 1 - JSX Basics
                    </span>

                    <HelloWorld />

                    <p>
                        My first reusable React class component.
                    </p>
                </section>
            </main>
        );
    }
}

export default App;