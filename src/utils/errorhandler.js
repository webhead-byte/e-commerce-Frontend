// utils/errorHandler.js

const HTTP_MESSAGES = {
  400: "Invalid request. Please check your input.",
  401: "Incorrect email or password.",
  403: "You don't have permission to do that.",
  404: "No account found with this email.",
  409: "An account with this email already exists.",
  422: "Please check your input and try again.",
  429: "Too many attempts. Please wait a moment.",
  500: "Server error. Please try again later.",
  503: "Service unavailable. Please try again later.",
};

export const extractError = (err) => {
  // Array of field errors  { errors: [{ message: "..." }] }
  if (err?.errors?.length) return err.errors[0].message ?? err.errors[0];
  // HTTP status code fallback
  if (err?.status && HTTP_MESSAGES[err.status]) return HTTP_MESSAGES[err.status];
  // Standard message string
  if (err?.message) return err.message;
  // Last resort
  return "Something went wrong. Please try again.";
};

// Returns field-level errors based on the error shape
// so you can highlight the right input
export const extractFieldError = (err) => {
  const msg = extractError(err).toLowerCase();
  if (err?.status === 401 || msg.includes("password"))              return { password: "Incorrect password." };
  if (err?.status === 404 || msg.includes("account") || msg.includes("email")) return { email: "No account found with this email." };
  if (err?.status === 409)                                          return { email: "An account with this email already exists." };
  return {};
};