// Simple form validation helpers used by the auth screens.

export const isValidEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).trim().toLowerCase());
};

// Validate the signup form. Returns an { field: message } object.
export const validateSignup = ({ name, email, password, confirmPassword }) => {
  const errors = {};

  if (!name || name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters';
  }
  if (!email) {
    errors.email = 'Email is required';
  } else if (!isValidEmail(email)) {
    errors.email = 'Enter a valid email address';
  }
  if (!password) {
    errors.password = 'Password is required';
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters';
  }
  if (password !== confirmPassword) {
    errors.confirmPassword = 'Passwords do not match';
  }

  return errors;
};

// Validate the login form. Returns an { field: message } object.
export const validateLogin = ({ email, password }) => {
  const errors = {};

  if (!email) {
    errors.email = 'Email is required';
  } else if (!isValidEmail(email)) {
    errors.email = 'Enter a valid email address';
  }
  if (!password) {
    errors.password = 'Password is required';
  }

  return errors;
};

// Validate the place-order form. Returns an { field: message } object.
export const validateOrder = ({ foodName, quantity, price }) => {
  const errors = {};

  if (!foodName || foodName.trim().length < 2) {
    errors.foodName = 'Enter a food name';
  }
  if (!quantity || isNaN(quantity) || Number(quantity) < 1) {
    errors.quantity = 'Quantity must be at least 1';
  }
  if (!price || isNaN(price) || Number(price) <= 0) {
    errors.price = 'Enter a valid price';
  }

  return errors;
};

// Convert raw Firebase auth error codes into friendly messages.
export const firebaseAuthErrorMessage = (code) => {
  switch (code) {
    case 'auth/email-already-in-use':
      return 'This email is already registered. Try logging in.';
    case 'auth/invalid-email':
      return 'The email address is not valid.';
    case 'auth/weak-password':
      return 'Password is too weak (minimum 6 characters).';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Incorrect email or password.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please try again later.';
    case 'auth/network-request-failed':
      return 'Network error. Check your internet connection.';
    default:
      return 'Something went wrong. Please try again.';
  }
};
