// Validation utilities for address forms
export const validateField = (value, rules) => {
  // Placeholder validation function
  if (!rules) return null;
  if (rules.required && !value) {
    return "This field is required";
  }
  return null;
};

// Address validation schema - object with field-level rules
export const addressValidationSchema = {
  name: { required: false },
  addressLine1: { required: false },
  addressLine2: { required: false },
  addressLine3: { required: false },
  pin: { required: false },
  cityId: { required: false },
  districtId: { required: false },
  stateId: { required: false },
  countryId: { required: false },
  phoneNumber: { required: false },
};

