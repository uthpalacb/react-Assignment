// Part02 - section 9: useState to highlight the selected item
import React, { useState } from 'react';

const ListGroupState: React.FC = () => {
  const cities = ['Colombo', 'Kandy', 'Galle'];
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  return (
    <ul className="list-group">
      {cities.map((city, index) => (
        <li
          key={index}
          className={`list-group-item ${selectedIndex === index ? 'active' : ''}`}
          onClick={() => setSelectedIndex(index)}
        >
          {city}
        </li>
      ))}
    </ul>
  );
};

export default ListGroupState;
