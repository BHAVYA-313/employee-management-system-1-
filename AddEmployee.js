import React, { useState, useEffect } from "react";

function AddEmployee({ addEmployee, updateEmployee, selectedEmployee }) {

  const [employee, setEmployee] = useState({
    id: "",
    name: "",
    email: "",
    department: "",
    salary: ""
  });

  useEffect(() => {
    if (selectedEmployee) {
      setEmployee(selectedEmployee);
    }
  }, [selectedEmployee]);

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (selectedEmployee) {
      updateEmployee(employee);
    } else {
      addEmployee(employee);
    }

    setEmployee({
      id: "",
      name: "",
      email: "",
      department: "",
      salary: ""
    });
  };

  return (

    <form onSubmit={handleSubmit}>

      <input name="id" placeholder="ID" value={employee.id} onChange={handleChange} />
      <input name="name" placeholder="Name" value={employee.name} onChange={handleChange} />
      <input name="email" placeholder="Email" value={employee.email} onChange={handleChange} />
      <input name="department" placeholder="Department" value={employee.department} onChange={handleChange} />
      <input name="salary" placeholder="Salary" value={employee.salary} onChange={handleChange} />

      <button type="submit">
        {selectedEmployee ? "Update" : "Add"}
      </button>

    </form>
  );
}

export default AddEmployee;