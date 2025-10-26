import React from "react";
import { Link, Outlet } from "react-router";  // Should be "react-router-dom"
import useUser from "../hooks/useUser";

const MainLayout = () => {
  const { visitedPages } = useUser();

  return (
    <div style={{ padding: 20 }}>
      {/* Header / Navigation bar is always visible on all pages */}
      <nav>
        <Link to="/">🏠 Home</Link> | 
        <Link to="/about">ℹ️ About</Link> | 
        <Link to="/movies">🎬 Movies</Link>
      </nav>

      <hr />

      {/* Render the matched child route component here */}
      <Outlet /> 

      {/* Footer is also always visible on all pages */}
      <footer style={{ marginTop: 30 }}>
        <h4>Visited Pages:</h4>
        <ul>
          {visitedPages.map((page, idx) => (
            <li key={idx}>{page}</li>
          ))}
        </ul>
      </footer>
    </div>
  );
};

export default MainLayout;
