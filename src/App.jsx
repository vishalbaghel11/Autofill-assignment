import React, { useState, useEffect } from "react";

const AutoFillForm = () => {
  // State for form data
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  // State to track if the form was autofilled
  const [isAutofilled, setIsAutofilled] = useState(false);

  // Load data from localStorage (Browser Storage API) on mount
  useEffect(() => {
    const savedData = localStorage.getItem("formData"); // ✅ Browser API
    if (savedData) {
      setFormData(JSON.parse(savedData));
      setIsAutofilled(true); // Show autofill indicator
      console.log("Autofilling form with:", JSON.parse(savedData));
    }
  }, []);

  // Save form data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("formData", JSON.stringify(formData)); // ✅ Browser API
  }, [formData]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      alert("Please fill in all required fields!");
      return;
    }
    console.log("Form submitted:", formData);
    alert("Form submitted!");
  };

  // Clear form & localStorage
  const handleClear = () => {
    localStorage.removeItem("formData"); // ✅ Browser API
    setFormData({ name: "", email: "", phone: "" });
    setIsAutofilled(false);
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto" }}>
      <form onSubmit={handleSubmit}>
        <h2>Autofill Form</h2>

        {isAutofilled && (
          <p style={{ color: "green" }}>
            Form data loaded from previous session ✅
          </p>
        )}

        <div style={{ marginBottom: "10px" }}>
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Phone:</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter your phone"
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <button type="submit" style={{ marginRight: "10px" }}>
          Submit
        </button>
        <button type="button" onClick={handleClear}>
          Clear
        </button>
      </form>
    </div>
  );
};

export default AutoFillForm;
