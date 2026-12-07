import React from 'react';
import {
    render,
    screen,
    fireEvent,
    within
} from '@testing-library/react';

import App from './App';
import HelloWorld from './HelloWorld';
import Counter from './Counter';
import List from './List';

// Sample data for testing the List component.
const sampleItems = [
    { name: 'Apple', type: 'Fruit' },
    { name: 'Banana', type: 'Fruit' },
    { name: 'Carrot', type: 'Vegetable' }
];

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

// List component tests

test('renders List inside the main application', () => {
    render(<App />);

    expect(
        screen.getByText('Produce Inventory')
    ).toBeTruthy();

    expect(
        screen.getByRole('list')
    ).toBeTruthy();
});

test('renders all 12 produce items in the application', () => {
    render(<App />);

    expect(
        screen.getAllByRole('listitem').length
    ).toBe(12);

    expect(
        screen.getByText('Total items: 12')
    ).toBeTruthy();
});

test('List renders names received through props', () => {
    render(<List items={sampleItems} />);

    expect(screen.getByText('Apple')).toBeTruthy();
    expect(screen.getByText('Banana')).toBeTruthy();
    expect(screen.getByText('Carrot')).toBeTruthy();
});

test('List displays the correct produce categories', () => {
    render(<List items={sampleItems} />);

    const rows = screen.getAllByRole('listitem');

    expect(
        within(rows[0]).getByText('Fruit')
    ).toBeTruthy();

    expect(
        within(rows[1]).getByText('Fruit')
    ).toBeTruthy();

    expect(
        within(rows[2]).getByText('Vegetable')
    ).toBeTruthy();
});

test('List preserves the original item order', () => {
    render(<List items={sampleItems} />);

    const names = screen
        .getAllByRole('listitem')
        .map(row =>
            row.querySelector('.produce-name').textContent
        );

    expect(names).toEqual([
        'Apple',
        'Banana',
        'Carrot'
    ]);
});

test('List displays a message for an empty array', () => {
    render(<List items={[]} />);

    expect(
        screen.getByRole('status').textContent
    ).toBe('No produce items found.');

    expect(
        screen.queryAllByRole('listitem').length
    ).toBe(0);
});

test('List updates when it receives new props', () => {
    const { rerender } = render(
        <List items={sampleItems} />
    );

    rerender(
        <List
            items={[
                { name: 'Mango', type: 'Fruit' }
            ]}
        />
    );

    expect(screen.getByText('Mango')).toBeTruthy();
    expect(screen.queryByText('Apple')).toBeNull();

    expect(
        screen.getAllByRole('listitem').length
    ).toBe(1);
});

test('List does not modify the original items array', () => {
    const items = Object.freeze([
        Object.freeze({
            name: 'Apple',
            type: 'Fruit'
        }),
        Object.freeze({
            name: 'Carrot',
            type: 'Vegetable'
        })
    ]);

    render(<List items={items} />);

    expect(items).toEqual([
        { name: 'Apple', type: 'Fruit' },
        { name: 'Carrot', type: 'Vegetable' }
    ]);

    expect(
        screen.getAllByRole('listitem').length
    ).toBe(2);
});