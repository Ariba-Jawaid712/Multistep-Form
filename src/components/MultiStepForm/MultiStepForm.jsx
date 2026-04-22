import { useState } from "react";
import Step1 from "./Step1";
import Step2 from "./Step2";
import Step3 from "./Step3";
import Review from "./Review";

const initialData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  city: "",
  country: "",
};

function MultiStepForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState({});

  const handleChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const validateStep = () => {
    let newErrors = {};

    if (step === 1) {
      if (!formData.firstName.trim())
        newErrors.firstName = "First name is required";
      if (!formData.lastName.trim())
        newErrors.lastName = "Last name is required";
    }

    if (step === 2) {
      if (!formData.email.trim())
        newErrors.email = "Email is required";
      else if (!/\S+@\S+\.\S+/.test(formData.email))
        newErrors.email = "Invalid email format";

      if (!formData.phone.trim())
        newErrors.phone = "Phone is required";
      else if (!/^[0-9]{10,15}$/.test(formData.phone))
        newErrors.phone = "Invalid phone number";
    }

    if (step === 3) {
      if (!formData.city.trim())
        newErrors.city = "City is required";
      if (!formData.country.trim())
        newErrors.country = "Country is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep()) {
      setStep((prev) => prev + 1);
    }
  };

  const prevStep = () => setStep((prev) => prev - 1);

  const handleSubmit = () => {
    alert("Form Submitted Successfully 🎉");
    setStep(1);
    setFormData(initialData);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Multi Step Form</h2>

        <div style={styles.progress}>
          Step {step} of 4
        </div>

        {step === 1 && (
          <Step1 data={formData} onChange={handleChange} errors={errors} />
        )}
        {step === 2 && (
          <Step2 data={formData} onChange={handleChange} errors={errors} />
        )}
        {step === 3 && (
          <Step3 data={formData} onChange={handleChange} errors={errors} />
        )}
        {step === 4 && <Review data={formData} />}

        <div style={styles.buttonContainer}>
          {step > 1 && (
            <button style={styles.backBtn} onClick={prevStep}>
              Back
            </button>
          )}

          {step < 4 ? (
            <button style={styles.nextBtn} onClick={nextStep}>
              Next
            </button>
          ) : (
            <button style={styles.submitBtn} onClick={handleSubmit}>
              Submit
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    padding: 20,
  },
  card: {
    background: "#fff",
    padding: 30,
    borderRadius: 12,
    width: "100%",
    maxWidth: 400,
    boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
  },
  heading: {
    textAlign: "center",
    marginBottom: 20,
  },
  progress: {
    textAlign: "center",
    marginBottom: 20,
    fontWeight: "bold",
    color: "#764ba2",
  },
  buttonContainer: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: 20,
  },
  backBtn: {
    padding: "10px 20px",
    background: "#ccc",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
  },
  nextBtn: {
    padding: "10px 20px",
    background: "#667eea",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
  },
  submitBtn: {
    padding: "10px 20px",
    background: "#28a745",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
  },
};

export default MultiStepForm;
