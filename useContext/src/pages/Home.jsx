import React from "react";
import { useNavigate } from "react-router";
import useUser from "../hooks/useUser";

function Home() {
  const { user, setVisitedPages } = useUser();
  const navigate = useNavigate();

  const goToMovie = (id) => {
    setVisitedPages(prev => [...prev, `Movie ${id}`]);
    navigate(`/movies/${id}`);
  };

  return (
    <div>
      <h2>Welcome, {user}</h2>
      <p>Select a movie:</p>
      <button onClick={() => goToMovie(1)}>🎬 Movie 1</button>
      <button onClick={() => goToMovie(2)}>🎬 Movie 2</button>
      <button onClick={() => goToMovie(99)}>🎬 Deep Movie Link</button>
    </div>
  );
}

export default Home;
