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
import FilteredList from './FilteredList';

// Sample data for testing List and FilteredList.
const sampleItems = [
    { name: 'Apple', type: 'Fruit' },
    { name: 'Banana', type: 'Fruit' },
    { name: 'Carrot', type: 'Vegetable' }
];

const filterItems = [
    { name: 'Apple', type: 'Fruit' },
    { name: 'Banana', type: 'Fruit' },
    { name: 'Pineapple', type: 'Fruit' },
    { name: 'Carrot', type: 'Vegetable' },
    { name: 'Broccoli', type: 'Vegetable' },
    { name: 'Cabbage', type: 'Vegetable' }
];

// Return the names currently displayed in the produce list.
const getDisplayedNames = () => {
    return screen
        .queryAllByRole('listitem')
        .filter(row => row.classList.contains('produce-item'))
        .map(row =>
            row.querySelector('.produce-name').textContent
        );
};

// Change the search input.
const searchFor = value => {
    fireEvent.change(
        screen.getByLabelText('Search produce'),
        {
            target: { value }
        }
    );
};

// Open the Bootstrap dropdown and select a category.
const selectType = type => {
    fireEvent.click(
        screen.getByLabelText('Produce type')
    );

    const menu = screen.getByRole('menu');

    fireEvent.click(
        within(menu).getByText(type)
    );
};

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

    expect(screen.getByText('6')).toBeTruthy();
    expect(screen.getByText('5')).toBeTruthy();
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
        getDisplayedNames().length
    ).toBe(12);

    // Check the updated inventory summary from FilteredList.
    expect(
        screen.getByText('Showing 12 of 12 items')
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

    expect(getDisplayedNames()).toEqual([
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
        getDisplayedNames().length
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
        getDisplayedNames().length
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
        getDisplayedNames().length
    ).toBe(2);
});

// FilteredList component tests

test('FilteredList initially displays all items', () => {
    render(<FilteredList items={filterItems} />);

    expect(getDisplayedNames()).toEqual([
        'Apple',
        'Banana',
        'Pineapple',
        'Carrot',
        'Broccoli',
        'Cabbage'
    ]);

    expect(
        screen.getByText('Showing 6 of 6 items')
    ).toBeTruthy();
});

test('search matches produce names by substring', () => {
    render(<FilteredList items={filterItems} />);

    searchFor('app');

    expect(getDisplayedNames()).toEqual([
        'Apple',
        'Pineapple'
    ]);
});

test('search is case insensitive', () => {
    render(<FilteredList items={filterItems} />);

    searchFor('APP');

    expect(getDisplayedNames()).toEqual([
        'Apple',
        'Pineapple'
    ]);
});

test('search ignores surrounding whitespace', () => {
    render(<FilteredList items={filterItems} />);

    searchFor('  app  ');

    expect(getDisplayedNames()).toEqual([
        'Apple',
        'Pineapple'
    ]);
});

test('Fruit dropdown displays only fruits', () => {
    render(<FilteredList items={filterItems} />);

    selectType('Fruit');

    expect(getDisplayedNames()).toEqual([
        'Apple',
        'Banana',
        'Pineapple'
    ]);
});

test('Vegetables dropdown displays only vegetables', () => {
    render(<FilteredList items={filterItems} />);

    selectType('Vegetables');

    expect(getDisplayedNames()).toEqual([
        'Carrot',
        'Broccoli',
        'Cabbage'
    ]);
});

test('All dropdown restores every item', () => {
    render(<FilteredList items={filterItems} />);

    selectType('Fruit');
    selectType('All');

    expect(getDisplayedNames()).toEqual([
        'Apple',
        'Banana',
        'Pineapple',
        'Carrot',
        'Broccoli',
        'Cabbage'
    ]);
});

test('combined search and Fruit filter returns matching fruits', () => {
    render(<FilteredList items={filterItems} />);

    searchFor('app');
    selectType('Fruit');

    expect(getDisplayedNames()).toEqual([
        'Apple',
        'Pineapple'
    ]);
});

test('combined filters require both conditions to match', () => {
    render(<FilteredList items={filterItems} />);

    searchFor('app');
    selectType('Vegetables');

    expect(
        getDisplayedNames()
    ).toEqual([]);

    expect(
        screen.getByText('No produce items found.')
    ).toBeTruthy();
});

test('combined search and Vegetable filter returns matching vegetables', () => {
    render(<FilteredList items={filterItems} />);

    searchFor('car');
    selectType('Vegetables');

    expect(getDisplayedNames()).toEqual([
        'Carrot'
    ]);
});

test('All bypasses category filtering but preserves search', () => {
    render(<FilteredList items={filterItems} />);

    searchFor('app');
    selectType('Vegetables');
    selectType('All');

    expect(getDisplayedNames()).toEqual([
        'Apple',
        'Pineapple'
    ]);

    expect(
        screen.getByLabelText('Search produce').value
    ).toBe('app');
});

test('clearing search preserves the selected category', () => {
    render(<FilteredList items={filterItems} />);

    selectType('Vegetables');
    searchFor('car');
    searchFor('');

    expect(getDisplayedNames()).toEqual([
        'Carrot',
        'Broccoli',
        'Cabbage'
    ]);
});

test('impossible searches display the empty results message', () => {
    render(<FilteredList items={filterItems} />);

    searchFor('xyz123');

    expect(
        getDisplayedNames()
    ).toEqual([]);

    expect(
        screen.getByText('Showing 0 of 6 items')
    ).toBeTruthy();

    expect(
        screen.getByRole('status').textContent
    ).toBe('No produce items found.');
});

test('punctuation is treated as literal search text', () => {
    render(<FilteredList items={filterItems} />);

    searchFor('[');

    expect(
        getDisplayedNames()
    ).toEqual([]);

    expect(
        screen.getByText('No produce items found.')
    ).toBeTruthy();
});

test('filtering does not modify the original produce array', () => {
    const items = Object.freeze(
        filterItems.map(item =>
            Object.freeze({ ...item })
        )
    );

    render(<FilteredList items={items} />);

    searchFor('app');
    selectType('Fruit');

    searchFor('');
    selectType('All');

    expect(items).toEqual(filterItems);

    expect(getDisplayedNames()).toEqual([
        'Apple',
        'Banana',
        'Pineapple',
        'Carrot',
        'Broccoli',
        'Cabbage'
    ]);
});