import { useState, useEffect } from "react";
import "./ApplicationForm.css";

export default function ApplicationForm({ jobTitle, onClose, positions }) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    applyPosition: jobTitle || "",
    email: "",
    phoneNumber: "",
    experience: "",
    degree: "",
    qualification: "",
    resume: null
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      if (!allowedTypes.includes(file.type)) {
        setErrors(prev => ({
          ...prev,
          resume: "Please upload a PDF or Word document"
        }));
        return;
      }
      // Validate file size (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        setErrors(prev => ({
          ...prev,
          resume: "File size should not exceed 5MB"
        }));
        return;
      }
      setFormData(prev => ({
        ...prev,
        resume: file
      }));
      setErrors(prev => ({
        ...prev,
        resume: ""
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }

    if (!formData.applyPosition) {
      newErrors.applyPosition = "Please select a position";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone number is required";
    } else if (!/^\+?[\d\s-]{10,}$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = "Phone number is invalid";
    }

    if (!formData.experience.trim()) {
      newErrors.experience = "Experience is required";
    }

    if (!formData.degree.trim()) {
      newErrors.degree = "Degree is required";
    }

    if (!formData.qualification.trim()) {
      newErrors.qualification = "Qualification is required";
    }

    if (!formData.resume) {
      newErrors.resume = "Please upload your resume";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Create FormData for file upload
      const submitData = new FormData();
      Object.keys(formData).forEach(key => {
        if (formData[key]) {
          submitData.append(key, formData[key]);
        }
      });

      // Replace with your actual API endpoint
      const response = await fetch('YOUR_API_ENDPOINT_HERE', {
        method: 'POST',
        body: submitData
      });

      if (response.ok) {
        setSubmitSuccess(true);
        setTimeout(() => {
          onClose();
        }, 2000);
      } else {
        throw new Error('Submission failed');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setErrors(prev => ({
        ...prev,
        submit: "Failed to submit application. Please try again."
      }));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="application_form_overlay" onClick={onClose}>
      <div className="application_form_container" onClick={(e) => e.stopPropagation()}>
        <button className="form_close_btn" onClick={onClose}>
          ×
        </button>

        <div className="form_header">
          <h2>Job Application Form</h2>
          <p>Fill in your details to apply for this position</p>
        </div>

        {submitSuccess ? (
          <div className="success_message">
            <div className="success_icon">✓</div>
            <h3>Application Submitted Successfully!</h3>
            <p>We'll review your application and get back to you soon.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="application_form">
            {/* First Name and Last Name */}
            <div className="form_row">
              <div className="form_group">
                <label htmlFor="firstName">
                  First Name <span className="required">*</span>
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className={errors.firstName ? "error" : ""}
                  placeholder="Enter your first name"
                />
                {errors.firstName && <span className="error_text">{errors.firstName}</span>}
              </div>

              <div className="form_group">
                <label htmlFor="lastName">
                  Last Name <span className="required">*</span>
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className={errors.lastName ? "error" : ""}
                  placeholder="Enter your last name"
                />
                {errors.lastName && <span className="error_text">{errors.lastName}</span>}
              </div>
            </div>

            {/* Apply Position */}
            <div className="form_group">
              <label htmlFor="applyPosition">
                Position Applied For <span className="required">*</span>
              </label>
              <select
                id="applyPosition"
                name="applyPosition"
                value={formData.applyPosition}
                onChange={handleChange}
                className={errors.applyPosition ? "error" : ""}
              >
                <option value="">Select a position</option>
                {positions.map((position) => (
                  <option key={position.id} value={position.title}>
                    {position.title}
                  </option>
                ))}
              </select>
              {errors.applyPosition && <span className="error_text">{errors.applyPosition}</span>}
            </div>

            {/* Email and Phone */}
            <div className="form_row">
              <div className="form_group">
                <label htmlFor="email">
                  Email Address <span className="required">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={errors.email ? "error" : ""}
                  placeholder="your.email@example.com"
                />
                {errors.email && <span className="error_text">{errors.email}</span>}
              </div>

              <div className="form_group">
                <label htmlFor="phoneNumber">
                  Phone Number <span className="required">*</span>
                </label>
                <input
                  type="tel"
                  id="phoneNumber"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  className={errors.phoneNumber ? "error" : ""}
                  placeholder="+91 XXXXX XXXXX"
                />
                {errors.phoneNumber && <span className="error_text">{errors.phoneNumber}</span>}
              </div>
            </div>

            {/* Experience */}
            <div className="form_group">
              <label htmlFor="experience">
                Total Experience <span className="required">*</span>
              </label>
              <input
                type="text"
                id="experience"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                className={errors.experience ? "error" : ""}
                placeholder="e.g., 3 years, 6 months"
              />
              {errors.experience && <span className="error_text">{errors.experience}</span>}
            </div>

            {/* Degree and Qualification */}
            <div className="form_row">
              <div className="form_group">
                <label htmlFor="degree">
                  Degree <span className="required">*</span>
                </label>
                <input
                  type="text"
                  id="degree"
                  name="degree"
                  value={formData.degree}
                  onChange={handleChange}
                  className={errors.degree ? "error" : ""}
                  placeholder="e.g., B.Tech, MCA, MBA"
                />
                {errors.degree && <span className="error_text">{errors.degree}</span>}
              </div>

              <div className="form_group">
                <label htmlFor="qualification">
                  Qualification <span className="required">*</span>
                </label>
                <input
                  type="text"
                  id="qualification"
                  name="qualification"
                  value={formData.qualification}
                  onChange={handleChange}
                  className={errors.qualification ? "error" : ""}
                  placeholder="e.g., Computer Science"
                />
                {errors.qualification && <span className="error_text">{errors.qualification}</span>}
              </div>
            </div>

            {/* Resume Upload */}
            <div className="form_group">
              <label htmlFor="resume">
                Upload Resume <span className="required">*</span>
              </label>
              <div className="file_upload_wrapper">
                <input
                  type="file"
                  id="resume"
                  name="resume"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  className="file_input"
                />
                <label htmlFor="resume" className="file_upload_label">
                  <span className="upload_icon">📎</span>
                  <span className="upload_text">
                    {formData.resume ? formData.resume.name : "Choose file (PDF, DOC, DOCX - Max 5MB)"}
                  </span>
                </label>
              </div>
              {errors.resume && <span className="error_text">{errors.resume}</span>}
            </div>

            {/* Submit Error */}
            {errors.submit && (
              <div className="submit_error">
                {errors.submit}
              </div>
            )}

            {/* Submit Button */}
            <div className="form_actions">
              <button
                type="submit"
                className="submit_btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner"></span>
                    Submitting...
                  </>
                ) : (
                  "Submit Application"
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}