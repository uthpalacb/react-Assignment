import React from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ListEmployeeComponent from './components/ListEmployeeComponent';
import AddEmployeeComponent from './components/AddEmployeeComponent';
import Header from './components/Header';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div>
      <Header />
      {/* basename only makes the router work under /lesson9 in this assignment project */}
      <Router basename="/lesson9">
        <Routes>
          <Route path="/" element={<ListEmployeeComponent />} />
          <Route path="/add-employee" element={<AddEmployeeComponent />} />
          <Route path="/update-employee/:id" element={<AddEmployeeComponent />} />
        </Routes>
      </Router>
      <Footer />
    </div>
  );
};

export default App;
