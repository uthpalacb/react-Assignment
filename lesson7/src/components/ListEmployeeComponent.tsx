import React from 'react';
import { useNavigate } from 'react-router-dom';

const ListEmployeeComponent: React.FC = () => {
  const navigate = useNavigate();

  // Dummy data from Part04 (the "existing table code")
  const employees = [
    { id: 1, firstname: 'Sandip', lastname: 'Perera', email: 'sandip@example.com' },
    { id: 2, firstname: 'Navod', lastname: 'Gunasinghe', email: 'navod@example.com' },
    { id: 3, firstname: 'Amara', lastname: 'Senarath', email: 'amara@example.com' },
  ];

  const handleAddEmployee = () => {
    navigate('/add-employee');
  };

  return (
    <div className="container mt-3">
      <h3 className="text-primary">Employee List</h3>
      <button className="btn btn-primary mb-3" onClick={handleAddEmployee}>
        Add Employee
      </button>
      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.firstname}</td>
              <td>{employee.lastname}</td>
              <td>{employee.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListEmployeeComponent;
