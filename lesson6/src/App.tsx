import React from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ListEmployeeComponent from './components/ListEmployeeComponent';
import Header from './components/Header';
import Footer from './components/Footer';

const AnotherComponent: React.FC = () => {
  return <h3 className="text-primary text-center">Welcome to the Employees Portal</h3>;
};

const App: React.FC = () => {
  return (
    <div>
      <Header />
      {/* basename only makes the router work under /lesson6 in this assignment project */}
      <Router basename="/lesson6">
        <Routes>
          <Route path="/" element={<ListEmployeeComponent />} />
          <Route path="/employees" element={<AnotherComponent />} />
        </Routes>
      </Router>
      <Footer />
    </div>
  );
};

export default App;
