import React, { useState } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";


import MainLayout from "./layout/MainLayout";
import UserContext from "./context/UserContext";
import Home from "./pages/Home";
import About from "./pages/About";
import Movies from "./pages/Movies";
import MovieDetail from "./pages/MovieDetail";

// thats new form me 
const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
//       { index: true, element: <Home /> }
//        index: true means this is the default child route for the parent path /.
//        It acts like / itself, no extra path required.
//        It’s more declarative than writing { path: "" } or { path: "/" } inside children.
//        This syntax clearly shows this child is the "index" (default) route for the parent.
      { index: true, element: <Home /> }, 
      { path: "about", element: <About /> }, // ye bs path set krrha jobhi <MainLayout />  me open hoga whi path upar show krne lagega
      { path: "movies", element: <Movies /> },
      { path: "movies/:id", element: <MovieDetail /> },
    ],
  },
]);

function App() {
  const [user, setUser] = useState("Nitish");
  const [visitedPages, setVisitedPages] = useState([]);

  return (
    <UserContext.Provider value={{ user, setUser, visitedPages, setVisitedPages }}>
      <RouterProvider router={router} />
    </UserContext.Provider>
  );
}

export default App;
