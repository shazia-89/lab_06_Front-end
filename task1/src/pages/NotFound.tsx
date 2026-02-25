import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <>
      <h1>404 - page Not Found</h1>
      <Link to="/">Go Home</Link>

    </>
  );
}