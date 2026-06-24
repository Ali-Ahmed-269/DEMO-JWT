// Import the NextResponse utility from Next.js server module to handle HTTP responses.
import { NextResponse } from "next/server";

// Define and export an asynchronous POST function to handle incoming HTTP POST requests.
export async function POST(request: Request) {
  // Begin a try block to handle any runtime exceptions or parsing errors gracefully.
  try {
    // Parse the request body as JSON asynchronously and store the result in the 'body' constant.
    const body = await request.json();

    // Destructure the 'email' and 'password' fields from the parsed request body.
    const { email, password } = body;

    // Await a new Promise that resolves after a 3000ms delay to simulate network latency.
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // Evaluate whether the email matches 'admin@example.com' and the password matches 'password123'.
    if (email === "admin@example.com" && password === "password123") {
      // If the credentials match, return a JSON response with status 200 indicating success.
      return NextResponse.json(
        // The first argument is the payload containing success flag, mock token, and user details.
        {
          // A boolean flag indicating that the authentication was successful.
          success: true,
          // A mock JWT token returned to the client for subsequent authorized requests.
          token: "mock-jwt-token",
          // An object containing the authenticated user's id, name, and email.
          user: {
            // The unique identifier for the user.
            id: 1,
            // The display name of the user.
            name: "Admin",
            // The email address of the authenticated user.
            email: "admin@example.com",
          },
        },
        // The second argument specifies the options, setting the HTTP status code to 200.
        { status: 200 }
      );
    } else {
      // If the credentials do not match, return a JSON response with status 401.
      return NextResponse.json(
        // The first argument is the payload containing success flag and failure message.
        {
          // A boolean flag indicating that the authentication failed.
          success: false,
          // The error message to be displayed to the user explaining the failure.
          message: "Invalid email or password",
        },
        // The second argument specifies the options, setting the HTTP status code to 401.
        { status: 401 }
      );
    }
  } catch (error) {
    // If an error is caught (e.g. invalid JSON body), return a JSON response with status 500.
    return NextResponse.json(
      // The payload returned to the client upon catching an unexpected exception.
      {
        // A boolean flag indicating that the operation failed.
        success: false,
        // The generic error message sent to the client.
        message: "Invalid email or password",
      },
      // The options setting the HTTP status code to 500 for an internal server error.
      { status: 500 }
    );
  }
}
