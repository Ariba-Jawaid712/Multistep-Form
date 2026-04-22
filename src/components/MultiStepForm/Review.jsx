function Review({ data }) {
  return (
    <div>
      <h3>Review Your Information</h3>
      <p><strong>Name:</strong> {data.firstName} {data.lastName}</p>
      <p><strong>Email:</strong> {data.email}</p>
      <p><strong>Phone:</strong> {data.phone}</p>
      <p><strong>City:</strong> {data.city}</p>
      <p><strong>Country:</strong> {data.country}</p>
    </div>
  );
}

export default Review;
