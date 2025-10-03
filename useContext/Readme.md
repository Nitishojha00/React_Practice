📘 Updated Notes on useContext in React (2025)
🔹 What’s the Problem?

In React, data is passed down from parent to child using props.

But if many nested components need the same data:

👉 You end up with prop drilling:

<Parent>
  <Child1 user={user} setUser={setUser} />
    <Child2 user={user} setUser={setUser} />
      <Child3 user={user} setUser={setUser} />
</Parent>


Too many props through layers

Harder to read

Harder to maintain

✅ Solution: useContext + Context API

React provides the Context API and the useContext hook to share data globally between components — without props.

🛠️ Step-by-Step: How to Use useContext
✅ Step 1: Create a Context

This will store your global data.

📄 UserContext.js

import { createContext } from "react";

// Create a context
const UserContext = createContext();

export default UserContext;

✅ Step 2: Provide Context to Components

Wrap your top-level components with a UserContext.Provider.

📄 App.jsx

import React, { useState } from "react";
import UserContext from "./UserContext";
import Profile from "./Profile";

function App() {
  const [user, setUser] = useState("Nitish");

  return (
    <UserContext.Provider value={{ user, setUser }}>
      <h1>React useContext Example</h1>
      <Profile />
    </UserContext.Provider>
  );
}

export default App;

✅ Step 3: Use useContext to Access Data Anywhere

Any child can now directly read or update the data — no props needed!

📄 Profile.jsx

import React, { useContext } from "react";
import UserContext from "./UserContext";

function Profile() {
  const { user, setUser } = useContext(UserContext);

  return (
    <div>
      <h2>Hello, {user} 👋</h2>
      <button onClick={() => setUser("Rahul")}>Change User</button>
    </div>
  );
}

export default Profile;

🔍 How It Works
Function	Purpose
createContext()	Creates a global context store
Provider	Shares values with all children
useContext(Context)	Reads the context inside any child
🎯 Advantages of useContext

✅ No more prop drilling
✅ Cleaner and shorter code
✅ Shared state for multiple components
✅ Easy to scale and maintain

🚀 When Should You Use It?

Many components need access to the same state (like user, theme, auth, etc.)

You're tired of passing props through 3+ layers

You want a simple global state without installing Redux or Zustand

🧾 Final Copy-Paste Code (Ready to Use)

📄 UserContext.js

import { createContext } from "react";
const UserContext = createContext();
export default UserContext;


📄 App.jsx

import React, { useState } from "react";
import UserContext from "./UserContext";
import Profile from "./Profile";

function App() {
  const [user, setUser] = useState("Nitish");

  return (
    <UserContext.Provider value={{ user, setUser }}>
      <h1>React useContext Example</h1>
      <Profile />
    </UserContext.Provider>
  );
}

export default App;


📄 Profile.jsx

import React, { useContext } from "react";
import UserContext from "./UserContext";

function Profile() {
  const { user, setUser } = useContext(UserContext);

  return (
    <div>
      <h2>Hello, {user} 👋</h2>
      <button onClick={() => setUser("Rahul")}>Change User</button>
    </div>
  );
}

export default Profile;

🏁 That’s It!

Now you can add more components and they can all access the same user state without passing it manually.

Want to split state into multiple contexts (e.g., ThemeContext, AuthContext)? Same steps apply!

Let me know if you want to extend this with custom hooks, multiple contexts, or context with reducer (useReducer).

Attach
Search
Study