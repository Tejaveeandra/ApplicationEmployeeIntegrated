import { useSelector } from "react-redux";

/**
 * Custom hook to get authenticated user data from Redux store
 * Returns user object with roles and other user information
 */
export const useAuth = () => {
  const roles = useSelector((state) => state.authorization?.roles || []);
  const employeeId = useSelector((state) => state.authorization?.employeeId || null);
  const permissions = useSelector((state) => state.authorization?.permissions || {});
  
  // Get additional user info from localStorage if needed
  const empName = localStorage.getItem("empName");
  const designation = localStorage.getItem("designation");
  
  const user = {
    roles,
    employeeId,
    permissions,
    empName,
    designation,
  };
  
  // Check if user is authenticated (has token)
  const token = localStorage.getItem("authToken");
  const isLoading = !token && roles.length === 0; // Loading if no token and no roles yet
  
  return {
    user,
    isLoading,
    isAuthenticated: !!token,
  };
};

