import EmpQualificationDetails from "../../../components/EmployeeComponents/EmployeeOverViewScreens/EmpQualificationDetails/EmpQualificationDetails"
import EmployeeQualificationRightside from "../../../components/EmployeeComponents/EmployeeOverViewScreens/EmployeeQualificationDetails/EmployeeQualificationRightside";
import styles from "../EmployeeQualificationDetails/EmployeeQualificationDetailsContainer.module.css";

const EmployeeQualificationDetailsContainer = () => {
    return (
        <div className={styles.EmployeeQualificationDetailsContainer}>
            <EmpQualificationDetails/>
            <EmployeeQualificationRightside/>
            
        </div>
    );
};
export default EmployeeQualificationDetailsContainer;