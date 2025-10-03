import React from "react";
import { useParams } from "react-router";

function MovieDetail() {
  const { id } = useParams();

  return (
    <div>
      <h2>🎥 Movie Detail Page</h2>
      <p>You are viewing movie ID: {id}</p>
    </div>
  );
}

export default MovieDetail;
