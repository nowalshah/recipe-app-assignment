import Navbar from "../components/Navbar";

// This is Home page components
export default function Home() {
  return (
    <>
      <Navbar />
      <div className="card">
        <h1>Welcome to My Recipe App</h1>
        <p>This project demonstrates React and Next.js basics.</p>
      </div>
    </>
  );
}
