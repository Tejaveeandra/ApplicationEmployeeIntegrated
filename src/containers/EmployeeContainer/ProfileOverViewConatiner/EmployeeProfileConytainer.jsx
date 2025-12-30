import EmployeeImage from "../../../components/EmployeeComponents/EmployeeOverViewScreens/EmployeeProfileComponet/EmployeeImage";
import EmployeeProfileMiddle from "../../../components/EmployeeComponents/EmployeeOverViewScreens/EmployeeProfileComponet/EmployeeProfileMiddle";
import EmployeeViewButton from "../../../components/EmployeeComponents/EmployeeOverViewScreens/EmployeeProfileComponet/EmployeeViewButton";
import Styles from "../EmployeeProfileContainer/EmployeeProfileContainer.module.css";


const EmployeeProfileContainer = () => {
    return(
        <div className={Styles.emp_profile_container}>
            <EmployeeImage/>
            <EmployeeProfileMiddle/>
            <EmployeeViewButton/>
        </div>
    );
}
export default EmployeeProfileContainer;