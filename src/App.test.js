import React from 'react';
import {
    render,
    screen,
    fireEvent
} from '@testing-library/react';

import App from './App';
import HelloWorld from './HelloWorld';
import Counter from './Counter';

// HelloWorld and application tests

test('renders the application title', () => {
    render(<App />);

    expect(
        screen.getByText('React Produce Explorer')
    ).toBeTruthy();
});

test('renders the coursework title', () => {
    render(<App />);

    expect(
        screen.getByText('CW-06: JavaScript - React')
    ).toBeTruthy();
});

test('renders HelloWorld inside the main application', () => {
    render(<App />);

    expect(
        screen.getByText('Hello World!')
    ).toBeTruthy();
});

test('renders HelloWorld independently', () => {
    render(<HelloWorld />);

    expect(
        screen.getByRole('heading', {
            name: 'Hello World!',
            level: 1
        })
    ).toBeTruthy();
});

test('HelloWorld can be reused multiple times', () => {
    render(
        <div>
            <HelloWorld />
            <HelloWorld />
        </div>
    );

    expect(
        screen.getAllByText('Hello World!').length
    ).toBe(2);
});

// Counter component tests

test('renders Counter inside the main application', () => {
    render(<App />);

    expect(
        screen.getByText('Interactive Counter')
    ).toBeTruthy();
});

test('counter starts at 5', () => {
    render(<Counter />);

    expect(
        screen.getByText('5')
    ).toBeTruthy();
});

test('counter increments by one after a click', () => {
    render(<Counter />);

    const button = screen.getByRole('button', {
        name: 'Increment'
    });

    fireEvent.click(button);

    expect(
        screen.getByText('6')
    ).toBeTruthy();
});

test('counter reaches 8 after three clicks', () => {
    render(<Counter />);

    const button = screen.getByRole('button', {
        name: 'Increment'
    });

    fireEvent.click(button);
    fireEvent.click(button);
    fireEvent.click(button);

    expect(
        screen.getByText('8')
    ).toBeTruthy();
});

test('counter handles repeated increments correctly', () => {
    render(<Counter />);

    const button = screen.getByRole('button', {
        name: 'Increment'
    });

    for (let i = 0; i < 20; i++) {
        fireEvent.click(button);
    }

    expect(
        screen.getByText('25')
    ).toBeTruthy();
});

test('separate Counter components maintain independent state', () => {
    render(
        <div>
            <Counter />
            <Counter />
        </div>
    );

    const buttons = screen.getAllByRole('button', {
        name: 'Increment'
    });

    fireEvent.click(buttons[0]);

    expect(
        screen.getByText('6')
    ).toBeTruthy();

    expect(
        screen.getByText('5')
    ).toBeTruthy();
});