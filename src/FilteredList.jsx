import React, { Component } from 'react';
import { DropdownButton, MenuItem } from 'react-bootstrap';
import List from './List';

class FilteredList extends Component {
    constructor(props) {
        super(props);

        // Initially display every produce item.
        this.state = {
            search: '',
            type: 'All'
        };
    }

    // Update the search text whenever the user types.
    onSearch = event => {
        this.setState({
            search: event.target.value
        });
    };

    // Update the selected produce category.
    onSelect = selectedType => {
        this.setState({
            type: selectedType
        });
    };

    // Check whether an item matches both filters.
    filterItem = item => {
        const search = this.state.search
            .trim()
            .toLowerCase();

        const searchMatches = item.name
            .toLowerCase()
            .includes(search);

        const typeMatches =
            this.state.type === 'All' ||
            item.type === this.state.type;

        return searchMatches && typeMatches;
    };

    render() {
        const filteredItems = this.props.items.filter(
            this.filterItem
        );

        // The displayed label is plural, but the data value is singular.
        const selectedLabel =
            this.state.type === 'Vegetable'
                ? 'Vegetables'
                : this.state.type;

        return (
            <div className="filtered-list">
                <h2>Produce Inventory</h2>

                <p>
                    Search for produce by name or select a
                    category to narrow down the results.
                </p>

                <div className="filter-controls">
                    <div className="search-group">
                        <label htmlFor="produce-search">
                            Search produce
                        </label>

                        <input
                            id="produce-search"
                            className="search-input"
                            type="search"
                            placeholder="Search by name..."
                            value={this.state.search}
                            onChange={this.onSearch}
                        />
                    </div>

                    <div className="type-group">
                        <label htmlFor="produce-filter">
                            Produce type
                        </label>

                        <DropdownButton
                            id="produce-filter"
                            title={selectedLabel}
                            onSelect={this.onSelect}
                            className="filter-dropdown"
                        >
                            <MenuItem
                                eventKey="Fruit"
                                active={this.state.type === 'Fruit'}
                            >
                                Fruit
                            </MenuItem>

                            <MenuItem
                                eventKey="Vegetable"
                                active={this.state.type === 'Vegetable'}
                            >
                                Vegetables
                            </MenuItem>

                            <MenuItem
                                eventKey="All"
                                active={this.state.type === 'All'}
                            >
                                All
                            </MenuItem>
                        </DropdownButton>
                    </div>
                </div>

                <div className="inventory-summary">
                    Showing {filteredItems.length} of{' '}
                    {this.props.items.length} items
                </div>

                {/* Pass only matching items to the List component. */}
                <List items={filteredItems} />
            </div>
        );
    }
}

export default FilteredList;