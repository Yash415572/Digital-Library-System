import React, { useMemo, useState, useEffect } from "react";
import "../Styles/book-now.css";


const COURSES = [
  "Ashtanga / Vinyasa Flow Yoga",
  "Morning Yoga Sadhna",
  "Introductory Yoga Sadhna",
  "Weekend Special Yoga Sadhna",
  "Medical Yoga Therapy",
  "Private One-to-One Sessions",
  "Prenatal & Postnatal Yoga",
  "Fat Loss Yoga Classes",
  "Don't Know Just Make a Appoinment",
];

const GENDERS = ["Male", "Female", "Non-binary", "Prefer not to say"];

const ACCOMMODATION_TYPES = ["Hostel", "PG", "Apartment", "Own Arrangement"];

// Minimal country list; extend as needed
const COUNTRIES = [
  { name: "India", code: "+91" },
  { name: "United States", code: "+1" },
  { name: "United Kingdom", code: "+44" },
  { name: "Canada", code: "+1" },
  { name: "Australia", code: "+61" },
  { name: "United Arab Emirates", code: "+971" },
];

function monthOptions(count = 12) {
  const opts = [];
  const now = new Date();
  for (let i = 0; i < count; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
    opts.push(
      d.toLocaleString(undefined, { month: "long", year: "numeric" })
    );
  }
  return opts;
}

const EMAIL_RE =
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i; // simple, reliable email test
const PHONE_RE = /^[0-9]{6,15}$/; // WhatsApp number (digits only, 6-15)

export default function BookNowForm() {
    
  const monthOpts = useMemo(() => monthOptions(14), []);
  const [submitted, setSubmitted] = useState(false);
  const [values, setValues] = useState({
    courseName: "",
    firstName: "",
    lastName: "",
    email: "",
    country: "",
    countryCode: "",
    phone: "",
    gender: "",
    courseMonth: "",
    accommodation: "",
    message: "",
  });
  const [errors, setErrors] = useState({});

  // When country changes, auto-fill country code
  useEffect(() => {
    const found = COUNTRIES.find((c) => c.name === values.country);
    setValues((v) => ({ ...v, countryCode: found?.code || v.countryCode }));
  }, [values.country]);

  function onChange(e) {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    // live-validate field
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function validate(v) {
    const e = {};
    if (!v.courseName) e.courseName = "This field is required.";
    if (!v.firstName) e.firstName = "This field is required.";
    if (!v.lastName) e.lastName = "This field is required.";
    if (!v.email) e.email = "This field is required.";
    else if (!EMAIL_RE.test(v.email)) e.email = "Enter a valid email.";
    if (!v.country) e.country = "This field is required.";
    if (!v.countryCode) e.countryCode = "Code is required.";
    if (!v.phone) e.phone = "This field is required.";
    else if (!PHONE_RE.test(v.phone))
      e.phone = "Digits only (6–15 characters).";
    if (!v.gender) e.gender = "This field is required.";
    if (!v.courseMonth) e.courseMonth = "This field is required.";
    if (!v.accommodation) e.accommodation = "This field is required.";
    return e;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const eMap = validate(values);
    setErrors(eMap);
    if (Object.keys(eMap).length) return;

    // pretend to post — swap with real API call
    console.log("Form payload:", values);
    setSubmitted(true);
    // reset
    setValues({
      courseName: "",
      firstName: "",
      lastName: "",
      email: "",
      country: "",
      countryCode: "",
      phone: "",
      gender: "",
      courseMonth: "",
      accommodation: "",
      message: "",
    });
    setTimeout(() => setSubmitted(false), 5000);
  }

  return (
    <div className="bnf-wrap">
      <h1 className="bnf-title pt-24">Application Form</h1>
      <p className="bnf-sub">Fill out the form carefully for registration</p>

      {submitted && (
        <div className="bnf-toast" role="status">
          ✅ Submitted! We’ll get back to you shortly.
        </div>
      )}

      <form className="bnf-form" onSubmit={handleSubmit} noValidate>
        {/* Course Name */}
        <div className="bnf-field">
          <label htmlFor="courseName">
            Course Name <span className="req">*</span>
          </label>
          <select
            id="courseName"
            name="courseName"
            value={values.courseName}
            onChange={onChange}
            aria-invalid={!!errors.courseName}
          >
            <option value="">Please Select</option>
            {COURSES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {errors.courseName && (
            <p className="bnf-error">{errors.courseName}</p>
          )}
        </div>

        {/* Full Name */}
        <div className="bnf-field bnf-grid-2">
          <div>
            <label htmlFor="firstName">
              Full Name <span className="req">*</span>
            </label>
            <input
              id="firstName"
              name="firstName"
              placeholder="First Name"
              value={values.firstName}
              onChange={onChange}
              aria-invalid={!!errors.firstName}
            />
            {errors.firstName && (
              <p className="bnf-error">{errors.firstName}</p>
            )}
          </div>
          <div className="bnf-top-pad">
            <input
              id="lastName"
              name="lastName"
              placeholder="Last Name"
              value={values.lastName}
              onChange={onChange}
              aria-invalid={!!errors.lastName}
            />
            {errors.lastName && <p className="bnf-error">{errors.lastName}</p>}
          </div>
        </div>

        {/* Email */}
        <div className="bnf-field">
          <label htmlFor="email">
            E-mail <span className="req">*</span>
          </label>
          <input
            id="email"
            name="email"
            placeholder="ex: myname@example.com"
            value={values.email}
            onChange={onChange}
            aria-invalid={!!errors.email}
            inputMode="email"
          />
          {errors.email && <p className="bnf-error">{errors.email}</p>}
        </div>

        {/* WhatsApp */}
        <div className="bnf-field bnf-grid-2">
          <div>
            <label htmlFor="countryCode">
              Whatsapp Number <span className="req">*</span>
            </label>
            <input
              id="countryCode"
              name="countryCode"
              placeholder="+91"
              value={values.countryCode}
              onChange={onChange}
              aria-invalid={!!errors.countryCode}
            />
            {errors.countryCode && (
              <p className="bnf-error">{errors.countryCode}</p>
            )}
          </div>
          <div className="bnf-top-pad">
            <input
              id="phone"
              name="phone"
              placeholder="Number"
              value={values.phone}
              onChange={(e) =>
                onChange({
                  target: {
                    name: "phone",
                    value: e.target.value.replace(/\D/g, ""),
                  },
                })
              }
              aria-invalid={!!errors.phone}
              inputMode="numeric"
            />
            {errors.phone && <p className="bnf-error">{errors.phone}</p>}
          </div>
        </div>

        {/* Gender */}
        <div className="bnf-field">
          <label htmlFor="gender">
            Gender <span className="req">*</span>
          </label>
          <select
            id="gender"
            name="gender"
            value={values.gender}
            onChange={onChange}
            aria-invalid={!!errors.gender}
          >
            <option value="">Please Select</option>
            {GENDERS.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
          {errors.gender && <p className="bnf-error">{errors.gender}</p>}
        </div>

        {/* Country */}
        <div className="bnf-field">
          <label htmlFor="country">
            Country <span className="req">*</span>
          </label>
          <select
            id="country"
            name="country"
            value={values.country}
            onChange={onChange}
            aria-invalid={!!errors.country}
          >
            <option value="">Please Select</option>
            {COUNTRIES.map((c) => (
              <option key={c.name} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
          {errors.country && <p className="bnf-error">{errors.country}</p>}
        </div>

        {/* Course Month */}
        <div className="bnf-field">
          <label htmlFor="courseMonth">
            Course Month <span className="req">*</span>
          </label>
          <select
            id="courseMonth"
            name="courseMonth"
            value={values.courseMonth}
            onChange={onChange}
            aria-invalid={!!errors.courseMonth}
          >
            <option value="">Please Select</option>
            {monthOpts.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
          {errors.courseMonth && (
            <p className="bnf-error">{errors.courseMonth}</p>
          )}
        </div>

        {/* Accommodation */}
        <div className="bnf-field">
          <label htmlFor="accommodation">
            Accommodation Type <span className="req">*</span>
          </label>
          <select
            id="accommodation"
            name="accommodation"
            value={values.accommodation}
            onChange={onChange}
            aria-invalid={!!errors.accommodation}
          >
            <option value="">Please Select</option>
            {ACCOMMODATION_TYPES.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
          {errors.accommodation && (
            <p className="bnf-error">{errors.accommodation}</p>
          )}
        </div>

        {/* Message */}
        <div className="bnf-field">
          <label htmlFor="message">Message/Question</label>
          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="Ask us anything…"
            value={values.message}
            onChange={onChange}
          />
        </div>

        <div className="bnf-actions">
          <button type="submit" className="bnf-btn">
            Submit Form
          </button>
        </div>
      </form>
    </div>
  );
}