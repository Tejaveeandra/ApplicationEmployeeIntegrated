import Styles from "../EmployeeBasicInfoContainer/EmployeeBasicInfoContainer.module.css";
import BasicInfoHeader from "../../../components/EmployeeComponents/EmployeeOverViewScreens/EmployeeBasicInformation/EmployeeBasicInfoHeader";
import EmployeeBasicInfoContent from "../../../components/EmployeeComponents/EmployeeOverViewScreens/EmployeeBasicInformation/EmployeeBasicInfoContent";
import EmployeeCurrentInfo from "../../../components/EmployeeComponents/EmployeeOverViewScreens/EmployeeBasicInformation/EmployeeCurrentInfo";

const EmployeeBasicInfoContainer = () => {
    return(
        <div className={Styles.container}>
            <BasicInfoHeader/>
            <div className={Styles.content}>
            <EmployeeBasicInfoContent/>
            <EmployeeCurrentInfo/>
            </div>
        </div>
    );
}
export default EmployeeBasicInfoContainer;