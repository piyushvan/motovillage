export const getTodayDateString = () => {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
};

export const formatDate = (dateStr: string) => {
  if (!dateStr) return "";
  const parts = dateStr.split("-");
  if (parts.length === 3) {
    return `${parts[2]}/${parts[1]}/${parts[0]}`; // DD/MM/YYYY
  }
  return dateStr;
};

export const validateBookingForm = (formValues: {
  name: string;
  phone: string;
  car: string;
  service: string;
  date: string;
}) => {
  const newErrors: Record<string, string> = {};

  // Validate Name
  const nameVal = formValues.name.trim();
  if (!nameVal) {
    newErrors.name = "Name is required";
  } else if (nameVal.length < 3) {
    newErrors.name = "Name must be at least 3 characters";
  } else if (!/^[a-zA-Z\s]+$/.test(nameVal)) {
    newErrors.name = "Name should only contain letters and spaces";
  }

  // Validate Phone (10 digits starting with 6-9)
  const phoneVal = formValues.phone.trim();
  if (!phoneVal) {
    newErrors.phone = "Phone number is required";
  } else if (!/^[6-9]\d{9}$/.test(phoneVal)) {
    newErrors.phone = "Enter a valid 10-digit number starting with 6-9";
  }

  // Validate Car Make & Model
  const carVal = formValues.car.trim();
  if (!carVal) {
    newErrors.car = "Car details are required";
  } else if (carVal.length < 3) {
    newErrors.car = "Car details must be at least 3 characters";
  }

  // Validate Service Selection
  if (!formValues.service) {
    newErrors.service = "Please select a service";
  }

  // Validate Date
  if (!formValues.date) {
    newErrors.date = "Preferred date is required";
  } else {
    const todayStr = getTodayDateString();
    if (formValues.date < todayStr) {
      newErrors.date = "Preferred date cannot be in the past";
    }
  }

  return newErrors;
};
