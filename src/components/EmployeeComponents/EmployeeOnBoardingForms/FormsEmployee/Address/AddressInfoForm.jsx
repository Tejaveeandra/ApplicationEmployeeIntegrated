import React, { forwardRef, useImperativeHandle } from "react";
import FormCheckbox from "../../../../../widgets/EmployeeWidgets/FormCheckBox/FormCheckBox";
import AddressSection from "../../../EmployeeOnBoardingForms/FormsEmployee/AddressSection/AddressSection";
import { useAddressFormik } from "../../../../../hooks/EmployeeHooks/useAddressFormik";
// Note: createAddressFields and defaultCountries may need to be defined elsewhere
// import {
//   createAddressFields,
//   defaultCountries,
// } from "../../../../../components/application-distribution/fieldConfigs";
import styles from "./AddressInfoForm.module.css";

// Placeholder functions - replace with actual implementations
const defaultCountries = [{ id: 1, name: "India" }];
const createAddressFields = (cityOptions = [], stateOptions = [], countries = [], districtOptions = []) => {
  return {
    currentAddress: {
      name: { type: "text", label: "Name", placeholder: "Enter name" },
      addressLine1: { type: "text", label: "Address Line 1", placeholder: "Enter address" },
      addressLine2: { type: "text", label: "Address Line 2", placeholder: "Enter address" },
      addressLine3: { type: "text", label: "Address Line 3", placeholder: "Enter address" },
      pin: { type: "text", label: "PIN Code", placeholder: "Enter PIN" },
      cityId: { type: "dropdown", label: "City", options: cityOptions },
      districtId: { type: "dropdown", label: "District", options: districtOptions },
      stateId: { type: "dropdown", label: "State", options: stateOptions },
      countryId: { type: "dropdown", label: "Country", options: countries },
      phoneNumber: { type: "text", label: "Phone Number", placeholder: "Enter phone" },
    },
    permanentAddress: {
      name: { type: "text", label: "Name", placeholder: "Enter name" },
      addressLine1: { type: "text", label: "Address Line 1", placeholder: "Enter address" },
      addressLine2: { type: "text", label: "Address Line 2", placeholder: "Enter address" },
      addressLine3: { type: "text", label: "Address Line 3", placeholder: "Enter address" },
      pin: { type: "text", label: "PIN Code", placeholder: "Enter PIN" },
      cityId: { type: "dropdown", label: "City", options: cityOptions },
      districtId: { type: "dropdown", label: "District", options: districtOptions },
      stateId: { type: "dropdown", label: "State", options: stateOptions },
      countryId: { type: "dropdown", label: "Country", options: countries },
      phoneNumber: { type: "text", label: "Phone Number", placeholder: "Enter phone" },
    },
  };
};

const AddressInfoFormNew = forwardRef(({ tempId, onSuccess }, ref) => {
  
  const {
    values,
    errors,
    touched,
    handleFieldChange,
    handleCheckboxChange,
    setFieldTouched,
    stateOptions,
    districtOptions,
    cityOptions,
    submitForm,
  } = useAddressFormik({ tempId, onSuccess });

  useImperativeHandle(ref, () => ({
    submitForm: () => submitForm(),
  }));

  const addressFields = createAddressFields(
    cityOptions,
    stateOptions,
    defaultCountries,
    districtOptions
  );

  const handleFieldBlur = (section, field) =>
    setFieldTouched(`${section}.${field}`, true);

 const onSameAddressToggle = (e) => {
    const isChecked = e?.target ? e.target.checked : e;
    handleCheckboxChange(isChecked);
  };

  return (
    <div className={styles.address_form_container}>

      <div className={styles.checkbox_section}>
        <FormCheckbox
          name="permanentAddressSame"
          checked={values.permanentAddressSame}
          onChange={onSameAddressToggle} // Use the safe handler
        />
        <span>Permanent Address Same as Current Address</span>
      </div>
      {/* --- CURRENT ADDRESS --- */}
      <AddressSection
        title="Current Address"
        fields={addressFields}
        section="currentAddress"
        values={values.currentAddress}
        errors={errors.currentAddress || {}}
        touched={touched.currentAddress || {}}
        onFieldChange={handleFieldChange}
        onFieldBlur={handleFieldBlur}
      />

      {/* --- PERMANENT ADDRESS --- */}
      {!values.permanentAddressSame && (
        <AddressSection
          title="Permanent Address"
          fields={addressFields}
          section="permanentAddress"
          values={values.permanentAddress}
          errors={errors.permanentAddress || {}}
          touched={touched.permanentAddress || {}}
          onFieldChange={handleFieldChange}
          onFieldBlur={handleFieldBlur}
          showDivider
        />
      )}
    </div>
  );
});

export default AddressInfoFormNew;