const Employee = require('../models/Employee');

// Add employee
exports.createEmployee = async (req, res) => {
  try {
    const employee = await Employee.create(req.body);
    res.status(201).json({ message: 'Employee added', data: employee });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// View all employees
exports.getAllEmployees = async (req, res) => {
  try {
    const employees = await Employee.find();
    res.status(200).json({ message: 'Employees fetched', data: employees });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// View single employee
exports.getEmployeeById = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) return res.status(404).json({ message: 'Employee not found' });
    res.status(200).json({ message: 'Employee fetched', data: employee });
  } catch (err) {
    res.status(400).json({ message: 'Invalid employee ID' });
  }
};

// Update employee
exports.updateEmployee = async (req, res) => {
  try {
    const updated = await Employee.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ message: 'Employee not found' });
    res.status(200).json({ message: 'Employee updated', data: updated });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Delete employee
exports.deleteEmployee = async (req, res) => {
  try {
    const deleted = await Employee.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Employee not found' });
    res.status(200).json({ message: 'Employee deleted', data: deleted });
  } catch (err) {
    res.status(400).json({ message: 'Invalid employee ID' });
  }
};
