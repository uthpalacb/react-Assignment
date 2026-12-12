// Part02 - sections 7 and 8: Fragment, key, conditional rendering, click events
import React from 'react';

const ListGroupCities: React.FC = () => {
  const cities: string[] = ['Colombo', 'Kandy', 'Galle'];

  const handleClick = (event: React.MouseEvent<HTMLLIElement>, index: number) => {
    console.log(`City index: ${index}`, event);
  };

  return (
    <>
      <h3>Cities in Sri Lanka</h3>
      {cities.length === 0 ? (
        <p>No cities available.</p>
      ) : (
        <ul className="list-group">
          {cities.map((city, index) => (
            <li
              key={index}
              className="list-group-item"
              onClick={(e) => handleClick(e, index)}
            >
              {city}
            </li>
          ))}
        </ul>
      )}
    </>
  );
};

export default ListGroupCities;
