// Utility function to generate employee data
export const generateEmployee = (id, name, department, level, type, status) => {
  return {
    id: id || `HYD ${String(5627182 + Math.floor(Math.random() * 1000)).padStart(7, '0')}`,
    name: name || `Employee ${id || 'Unknown'}`,
    employeeName: name || `Employee ${id || 'Unknown'}`,
    dept: department || 'IT Cell',
    department: department || 'IT Cell',
    level: level || 'Level 4',
    type: type || 'Permanent',
    status: status || 'Active',
  };
};

