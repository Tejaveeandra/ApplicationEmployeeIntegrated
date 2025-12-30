import React from "react";
import EmployeeImage from "../../../components/EmployeeComponents/EmployeeProfileComponet/EmployeeImage";
import EmployeeProfileMiddle from "../../../components/EmployeeComponents/EmployeeProfileComponet/EmployeeProfileMiddle";
import Styles from "./EmployeeProfileContainer.module.css";

const EmployeeProfileContainer = () => {
  return (
    <div className={Styles.emp_profile_container}>
      <EmployeeImage />
      <EmployeeProfileMiddle />
    </div>
  );
};

export default EmployeeProfileContainer;
