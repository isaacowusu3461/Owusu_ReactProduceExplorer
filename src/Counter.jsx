import React, { Component } from 'react';

class Counter extends Component {
    constructor(props) {
        super(props);

        // Set the initial counter value.
        this.state = {
            count: 5
        };
    }

    // Increase the count using the previous state.
    increment = () => {
        this.setState(previousState => ({
            count: previousState.count + 1
        }));
    };

    render() {
        return (
            <div className="counter">
                <h2>Interactive Counter</h2>

                <p>
                    Click the button to increase the counter.
                </p>

                <div className="counter-display">
                    <span className="counter-label">
                        Current Count
                    </span>

                    <span
                        className="counter-value"
                        aria-live="polite"
                    >
                        {this.state.count}
                    </span>
                </div>

                <button
                    type="button"
                    className="primary-button"
                    onClick={this.increment}
                >
                    Increment
                </button>
            </div>
        );
    }
}

export default Counter;