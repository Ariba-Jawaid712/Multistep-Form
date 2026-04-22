function Step3({ data, onChange, errors }) {
  return (
    <>
      <input
        style={inputStyle}
        placeholder="City"
        value={data.city}
        onChange={(e) => onChange("city", e.target.value)}
      />
      {errors.city && <p style={errorStyle}>{errors.city}</p>}

      <input
        style={inputStyle}
        placeholder="Country"
        value={data.country}
        onChange={(e) => onChange("country", e.target.value)}
      />
      {errors.country && <p style={errorStyle}>{errors.country}</p>}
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

export default Step3;
