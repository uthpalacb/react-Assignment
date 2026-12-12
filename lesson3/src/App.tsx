import React from 'react';
import Hi from './Hi';
import HiBasic from './HiBasic';

// /lesson3/a -> sections 1-2: Hi component with HTML passed as children
// /lesson3/  -> section 4:   final Hi component (Bootstrap dismissible alert)
const App: React.FC = () => {
  const part = window.location.pathname.replace(/\/+$/, '').split('/').pop();

  if (part === 'a') {
    return (
      <div>
        <HiBasic>
          <h3>Welcome to the React Tutorial</h3>
          <p>This is a reusable component with custom HTML content passed as children!</p>
        </HiBasic>
      </div>
    );
  }

  return (
    <div>
      <Hi>
        <h3>Welcome to the React Tutorial</h3>
        <p>This is a reusable component with custom HTML content passed as children!</p>
      </Hi>
    </div>
  );
};

export default App;
