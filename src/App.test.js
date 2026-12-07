import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';
import HelloWorld from './HelloWorld';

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