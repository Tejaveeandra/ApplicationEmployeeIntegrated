import React from "react";
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "../../components/EmployeeComponents/ProtectedRoute";

// employee pages
import EmployeeLanding from "../../components/EmployeeComponents/EmployeeLandingPage/EmployeeLanding";
import OnboardNewEmployeePage from "../../components/EmployeeComponents/EmployeeOnBoardingForms/OnboardNewEmployeePage/OnboardNewEmployeePage";
import NewEmployeeOnboarding from "./EmployeeFormsConatiner/EmployeeFormsContainer";
import EmployeeModuleContainer from "./EmployeeModuleConatiner/EmployeeModuleConatianer";
import EmployeeOverviewHRContainer from "./EmployeeOverviewContainer/EmployeeModuleConatianer";
import EmployeeOnBoardingContainer from "./EmployeeOnBoarding-container/EmployeeOnBoardingContainer";

function EmployeeRoutes() {
  return (
    <Routes>

      {/* Landing */}
      <Route
        path="/"
        element={
          <ProtectedRoute allowedRoles={["DO", "CO", "HR", "ADMIN"]}>
            <EmployeeLanding />
          </ProtectedRoute>
        }
      />

      {/* Skill Test */}
      <Route
        path=":role-employee-onboarding/skilltest"
        element={
          <ProtectedRoute allowedRoles={["DO", "CO", "HR", "ADMIN"]}>
            <OnboardNewEmployeePage />
          </ProtectedRoute>
        }
      />

      {/* New Employee Onboarding */}
      <Route
        path=":role-new-employee-onboarding/*"
        element={
          <ProtectedRoute allowedRoles={["DO", "CO", "HR", "ADMIN"]}>
            <NewEmployeeOnboarding />
          </ProtectedRoute>
        }
      />

      {/* Review */}
      <Route
        path=":role-review/*"
        element={
          <ProtectedRoute allowedRoles={["DO", "CO", "HR", "ADMIN"]}>
            <EmployeeModuleContainer />
          </ProtectedRoute>
        }
      />

      {/* Profile Overview */}
      <Route
        path="profile-overview/:employeeId/*"
        element={
          <ProtectedRoute allowedRoles={["DO", "HR", "CO", "ADMIN"]}>
            <EmployeeOverviewHRContainer />
          </ProtectedRoute>
        }
      />

      {/* Catch-all */}
      <Route
        path="*"
        element={
          <ProtectedRoute allowedRoles={["DO", "CO", "HR", "ADMIN"]}>
            <EmployeeOnBoardingContainer />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default EmployeeRoutes;