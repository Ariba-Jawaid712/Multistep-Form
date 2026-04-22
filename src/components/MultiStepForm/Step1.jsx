function Step1({ data, onChange, errors }) {
  return (
    <>
      <input
        style={inputStyle}
        placeholder="First Name"
        value={data.firstName}
        onChange={(e) => onChange("firstName", e.target.value)}
      />
      {errors.firstName && <p style={errorStyle}>{errors.firstName}</p>}

      <input
        style={inputStyle}
        placeholder="Last Name"
        value={data.lastName}
        onChange={(e) => onChange("lastName", e.target.value)}
      />
      {errors.lastName && <p style={errorStyle}>{errors.lastName}</p>}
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

export default Step1;
