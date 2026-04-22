function Step2({ data, onChange, errors }) {
  return (
    <>
      <input
        style={inputStyle}
        type="email"
        placeholder="Email"
        value={data.email}
        onChange={(e) => onChange("email", e.target.value)}
      />
      {errors.email && <p style={errorStyle}>{errors.email}</p>}

      <input
        style={inputStyle}
        type="tel"
        placeholder="Phone"
        value={data.phone}
        onChange={(e) => onChange("phone", e.target.value)}
      />
      {errors.phone && <p style={errorStyle}>{errors.phone}</p>}
    </>
  );
}

const inputStyle = {
  width: "100%",
  padding: 12,
  marginBottom: 8,
  borderRadius: 6,
  border: "1px solid #ccc",
};

const errorStyle = {
  color: "red",
  fontSize: 12,
  marginBottom: 10,
};

export default Step2;
