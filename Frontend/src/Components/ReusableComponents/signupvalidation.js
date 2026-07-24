import { setError } from "../../Redux/Reducers/trainResultSlice";

 export function validate (userdetails) {
  const errors = {};

  // Email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!userdetails.email) {
    errors.email = "Email is required";
  } else if (!emailRegex.test(userdetails.email)) {
    errors.email = "Enter a valid email (e.g. rahul@gmail.com)";
  }

  // Username
  const usernameRegex = /[!@#$%^&*(),.?":{}|<>]/;

  if (!userdetails.username) {
    errors.username = "Username is required";
  } else if (!usernameRegex.test(userdetails.username)) {
    errors.username =
      "Username must contain at least one special character";
  }

  // Password
  const passwordRegex = /^(?=.*[!@#$%^&*]).{8,}$/;

  if (!userdetails.password) {
    errors.password = "Password is required";
  } else if (!passwordRegex.test(userdetails.password)) {
    errors.password =
      "Password must be at least 8 characters and contain one special character";
  }

  return errors;
};