import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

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

test('renders the setup confirmation message', () => {
    render(<App />);

    expect(
        screen.getByText('React is running successfully.')
    ).toBeTruthy();
});