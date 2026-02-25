import { Link, Outlet } from "react-router-dom";

export default function Lauyout() {
    return (
        <>
          <nav style={{ display: "flex", gap: "1rem" }}>
            <Link to="/">Home</Link>
            <Link to="/courses">Courses</Link>
            <Link to="/about">About</Link>
          </nav>

          <main>
            <Outlet />
          </main>

          <footer>Student Portal 2026</footer>
        </>
    );
}