import React from 'react';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import ListEmployeeDummy from './components/ListEmployeeDummy'; // Part04 list (dummy data)
import ListEmployeeComponent from './components/ListEmployeeComponent'; // final list (REST API)

// /lesson5/a -> section 1: Header + dummy list
// /lesson5/b -> section 2: Header + Footer + dummy list
// /lesson5/  -> sections 3-6: Header + Footer + list from REST API (Axios)
const App: React.FC = () => {
  const part = window.location.pathname.replace(/\/+$/, '').split('/').pop();

  if (part === 'a') {
    return (
      <div>
        <Header />
        <ListEmployeeDummy />
      </div>
    );
  }

  if (part === 'b') {
    return (
      <div>
        <Header />
        <ListEmployeeDummy />
        <Footer />
      </div>
    );
  }

  return (
    <div>
      <Header />
      <ListEmployeeComponent />
      <Footer />
    </div>
  );
};

export default App;
