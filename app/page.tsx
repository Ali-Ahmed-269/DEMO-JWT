import { redirect } from "next/navigation";

// Define the Default Home Page component that redirects visitors to the login page.
export default function HomePage() {
  // Use Next.js redirect function to send any visitors automatically to the /login page path.
  redirect("/login");
}
