import React, { useState } from "react";
import AddEmployee from "./components/AddEmployee";
import EmployeeList from "./components/EmployeeList";

function App() {

  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [search, setSearch] = useState("");

  // Add Employee
  const addEmployee = (emp) => {
    setEmployees([...employees, emp]);
  };

  // Delete Employee
  const deleteEmployee = (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      setEmployees(employees.filter(emp => emp.id !== id));
    }
  };

  // Edit Employee
  const editEmployee = (emp) => {
    setSelectedEmployee(emp);
  };

  // Update Employee
  const updateEmployee = (updatedEmp) => {
    const updatedList = employees.map(emp =>
      emp.id === updatedEmp.id ? updatedEmp : emp
    );

    setEmployees(updatedList);
    setSelectedEmployee(null);
  };

  // Search Filter
  const filteredEmployees = employees.filter(emp =>
    emp.name.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <div className="container">

      <h1>Employee Management System</h1>

      {/* SEARCH BOX */}

      <input
        type="text"
        placeholder="Search employee by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <AddEmployee
        addEmployee={addEmployee}
        updateEmployee={updateEmployee}
        selectedEmployee={selectedEmployee}
      />

      <EmployeeList
        employees={filteredEmployees}
        deleteEmployee={deleteEmployee}
        editEmployee={editEmployee}
      />

    </div>

  );
}

export default App;