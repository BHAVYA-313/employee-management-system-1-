

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!editData.name || !editData.email || !editData.salary) {
      alert("Name, Email and Salary are required");
      return;
    }
    if (!validateEmail(editData.email)) {
      alert("Invalid email format");
      return;
    }
    if (isNaN(editData.salary)) {
      alert("Salary must be numeric");
      return;
    }

    updateEmployee(editData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Edit Employee</h2>

      <input name="name" value={editData.name} onChange={handleChange} />
      <input name="email" value={editData.email} onChange={handleChange} />
      <input name="phone" value={editData.phone} onChange={handleChange} />
      <input name="department" value={editData.department} onChange={handleChange} />
      <input name="designation" value={editData.designation} onChange={handleChange} />
      <input name="salary" value={editData.salary} onChange={handleChange} />
      <input type="date" name="doj" value={editData.doj} onChange={handleChange} />

      <button type="submit">Update Employee</button>
    </form>
  );
}

export default EditEmployee;