function ErrorMessage({ message }) {
  return (
    <div className="error-box">
      <h3>⚠️ Something went wrong</h3>
      <p>{message}</p>
      <p>Please try again later.</p>
    </div>
  );
}

export default ErrorMessage;