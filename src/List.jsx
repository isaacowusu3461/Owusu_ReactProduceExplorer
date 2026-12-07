import React, { Component } from 'react';

class List extends Component {
    render() {
        const items = this.props.items;

        // Display a message when there are no matching items.
        if (items.length === 0) {
            return (
                <p className="empty-message" role="status">
                    No produce items found.
                </p>
            );
        }

        return (
            <ul className="produce-list">
                {items.map(item => (
                    <li
                        key={item.name}
                        className="produce-item"
                    >
                        <span className="produce-name">
                            {item.name}
                        </span>

                        <span
                            className={
                                'produce-type ' +
                                item.type.toLowerCase()
                            }
                        >
                            {item.type}
                        </span>
                    </li>
                ))}
            </ul>
        );
    }
}

export default List;