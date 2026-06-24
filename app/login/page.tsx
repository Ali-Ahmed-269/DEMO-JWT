"use client"; // Instructs Next.js that this file is a client-side component using React hooks.

// Import React hooks to handle state management within the login form component.
import React, { useState, FormEvent } from "react";
// Import Axios library to perform asynchronous HTTP POST requests to the backend.
import axios from "axios";
// Import CSS module classes to apply custom styling to the elements.
import styles from "./login.module.css";

// Interface representing the user data returned upon a successful authentication response.
interface UserData {
  id: number; // The user ID number.
  name: string; // The user's full name.
  email: string; // The user's email address.
}

// Interface representing the successful API response structure containing the token and user info.
interface LoginResponse {
  success: boolean; // Successful status confirmation.
  token: string; // The mocked JWT token returned by the authentication server.
  user: UserData; // The user profile object containing ID, name, and email.
}

// Define and export the main Login React component as the default export.
export default function LoginPage() {
  // Hook initializing the state variable 'email' and its setter function to store input values.
  const [email, setEmail] = useState<string>("");
  // Hook initializing the state variable 'password' and its setter function to store input values.
  const [password, setPassword] = useState<string>("");
  // Hook initializing 'isLoading' to track asynchronous operations and show a loading spinner.
  const [isLoading, setIsLoading] = useState<boolean>(false);
  // Hook initializing 'error' to capture and display failure messages returned from the API.
  const [error, setError] = useState<string | null>(null);
  // Hook initializing 'responseData' to store authentication success payloads like the token and user.
  const [responseData, setResponseData] = useState<LoginResponse | null>(null);

  // Define an asynchronous function to handle form submission events.
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    // Prevent the default HTML form submission behavior to handle validation and request via JS.
    event.preventDefault();
    // Clear any previous error message state before initiating a new login request attempt.
    setError(null);
    // Set the loading state to true to disable form inputs and render the spinner animation.
    setIsLoading(true);

    try {
      // Send a POST request to our API endpoint using Axios, passing the email and password fields.
      const response = await axios.post<LoginResponse>("/api/login", {
        email, // The email string captured from the input field state.
        password, // The password string captured from the input field state.
      });

      // Update the response data state with the success payload returned by the server.
      setResponseData(response.data);
    } catch (err: any) {
      // Check if the error has a response object with a message field provided by our backend route.
      if (err.response && err.response.data && err.response.data.message) {
        // Update the error state with the custom error message returned from the backend.
        setError(err.response.data.message);
      } else {
        // Fall back to a generic error message if the API is unreachable or returned an unexpected format.
        setError("Something went wrong. Please check your credentials and try again.");
      }
    } finally {
      // Reset the loading state to false to re-enable inputs and hide the spinner animation.
      setIsLoading(false);
    }
  };

  // Define a function allowing users to log out and clear the authenticated state credentials.
  const handleLogout = () => {
    // Reset responseData to null to display the login form again.
    setResponseData(null);
    // Clear the email input state back to empty.
    setEmail("");
    // Clear the password input state back to empty.
    setPassword("");
  };

  // Render the login interface wrapped in a full-screen layout container.
  return (
    // Top-level HTML division styled using the container class from our CSS module.
    <div className={styles.container}>
      {/* Container card wrapping the dynamic card forms and details */}
      <div className={styles.card}>
        {/* Render the successful authorization details if responseData state contains values */}
        {responseData ? (
          // Division representing the success state visualization card
          <div className={styles.successCard}>
            {/* Display success message heading with an visual badge indicators */}
            <h2 className={styles.successTitle}>
              {/* Status text showing the login was successful */}
              🎉 Login Successful!
            </h2>
            
            {/* Visual row representing the user's name details */}
            <div className={styles.detailRow}>
              {/* Text label indicating that this field corresponds to the name */}
              <span className={styles.detailLabel}>Name</span>
              {/* Display the authenticated user's name parsed from state */}
              <span className={styles.detailVal}>{responseData.user.name}</span>
            </div>

            {/* Visual row representing the user's email details */}
            <div className={styles.detailRow}>
              {/* Text label indicating that this field corresponds to the email */}
              <span className={styles.detailLabel}>Email</span>
              {/* Display the authenticated user's email address parsed from state */}
              <span className={styles.detailVal}>{responseData.user.email}</span>
            </div>

            {/* Visual row representing the generated JWT token details */}
            <div className={styles.detailRow}>
              {/* Text label indicating that this field corresponds to the access token */}
              <span className={styles.detailLabel}>JWT Token</span>
              {/* Display the mocked JWT authentication token string */}
              <span className={styles.detailVal}>{responseData.token}</span>
            </div>

            {/* Clickable button triggering the handleLogout handler callback */}
            <button onClick={handleLogout} className={styles.signOutButton}>
              {/* Label instructing the client to return to the credential submission screen */}
              Sign Out
            </button>
          </div>
        ) : (
          // Render the login input fields form if user has not yet authenticated successfully
          <form onSubmit={handleSubmit}>
            {/* Application branding header title */}
            <h1 className={styles.title}>Welcome Back</h1>
            {/* Short subtitle instruction guiding credentials entry */}
            <p className={styles.subtitle}>Enter your admin details to access your account</p>

            {/* Render the error alert division block if the error state contains a string */}
            {error && (
              // Alert box containing the specific validation or response failure string
              <div className={styles.error}>
                {/* Visual text content showing the validation error string */}
                {error}
              </div>
            )}

            {/* Form grouping element holding the email input field and label */}
            <div className={styles.formGroup}>
              {/* Label identifier pointing to the email input element */}
              <label htmlFor="email" className={styles.label}>
                {/* Visible display label for the email address field */}
                Email Address
              </label>
              {/* Form text input field for capture of the email address */}
              <input
                // Sets unique identifier linking standard label structures
                id="email"
                // Sets the input HTML element type to email for basic syntax verification
                type="email"
                // Binds the value of this field to the email React state variable
                value={email}
                // Sets placeholder value displayed prior to user character entries
                placeholder="admin@example.com"
                // Disables modifications to this element while a network request is loading
                disabled={isLoading}
                // Event listener updating the state hook variable as keyboard events occur
                onChange={(e) => setEmail(e.target.value)}
                // Forces browser validation to ensure user completes the field before submitting
                required
                // Apply input style classes from our external CSS module
                className={styles.input}
              />
            </div>

            {/* Form grouping element holding the password input field and label */}
            <div className={styles.formGroup}>
              {/* Label identifier pointing to the password input element */}
              <label htmlFor="password" className={styles.label}>
                {/* Visible display label for the secret password field */}
                Password
              </label>
              {/* Form security text input field for capture of the secret key */}
              <input
                // Sets unique identifier linking standard label structures
                id="password"
                // Sets the input type to password to hide user keyboard inputs
                type="password"
                // Binds the value of this field to the password React state variable
                value={password}
                // Sets placeholder dots layout prior to typing input characters
                placeholder="••••••••••••"
                // Disables input changes when form submission requests are actively loading
                disabled={isLoading}
                // Event listener updating the state hook variable as keyboard events occur
                onChange={(e) => setPassword(e.target.value)}
                // Form validation requiring entry prior to submitting input payload
                required
                // Apply input style classes from our external CSS module
                className={styles.input}
              />
            </div>

            {/* Submission button with loading spinner conditional visual renderings */}
            <button
              // Sets the button HTML trigger type to trigger form onSubmit handling
              type="submit"
              // Disables click interactions when form submission requests are actively loading
              disabled={isLoading}
              // Apply dynamic classes from the CSS module to style states
              className={styles.button}
            >
              {/* Render either a spinner element or the sign in label text conditionally */}
              {isLoading ? (
                // Displays loading spinner division when requests are unresolved
                <div className={styles.spinner} />
              ) : (
                // Text label displayed when client is not loading
                "Sign In"
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
