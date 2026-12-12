// Part02 - sections 11 and 12: props (data + function props)
import React from 'react';

interface ListGroupProps {
  heading: string;
  items: string[];
  onItemClick?: (item: string) => void; // optional
}

const ListGroup: React.FC<ListGroupProps> = ({ heading, items, onItemClick }) => {
  return (
    <>
      <h3>{heading}</h3>
      <ul className="list-group">
        {items.map((item, index) => (
          <li
            key={index}
            className="list-group-item"
            onClick={() => onItemClick?.(item)}
          >
            {item}
          </li>
        ))}
      </ul>
    </>
  );
};

export default ListGroup;
