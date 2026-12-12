import React from 'react';
import ListGroupCities from './ListGroupCities';
import ListGroupState from './ListGroupState';
import ListGroup from './ListGroup';

// /lesson2/a -> sections 7 & 8   (fragments, conditional rendering, events)
// /lesson2/b -> sections 9 & 10  (state, two independent lists)
// /lesson2/c -> sections 11 & 12 (props, function props)
const App: React.FC = () => {
  const cities = ['Colombo', 'Kandy', 'Galle'];
  const part = window.location.pathname.replace(/\/+$/, '').split('/').pop();

  const handleItemClick = (city: string) => {
    console.log(`Selected city: ${city}`);
  };

  if (part === 'a') {
    return (
      <div className="container my-3">
        <ListGroupCities />
      </div>
    );
  }

  if (part === 'b') {
    return (
      <div className="container my-3">
        <ListGroupState />
        <br />
        <ListGroupState />
      </div>
    );
  }

  if (part === 'c') {
    return (
      <div className="container my-3">
        <ListGroup heading="City List" items={cities} onItemClick={handleItemClick} />
      </div>
    );
  }

  return (
    <div className="container my-3">
      <h4>Lesson 2 - choose a part:</h4>
      <ul>
        <li><a href="/lesson2/a">Part A - Sections 7 &amp; 8: Fragments, conditional rendering, events</a></li>
        <li><a href="/lesson2/b">Part B - Sections 9 &amp; 10: State, two independent lists</a></li>
        <li><a href="/lesson2/c">Part C - Sections 11 &amp; 12: Props and function props</a></li>
      </ul>
    </div>
  );
};

export default App;
