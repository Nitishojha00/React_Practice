📘 Notes on useContext in React


🔹 Problem Before useContext

In React, data is often passed from parent to child using props.
But if you have a deeply nested component tree, passing props through every level (even when intermediate components don’t need them) causes:

👉   Prop Drilling: sending the same variables through many components.
 
Reduced Code Readability.

Hard Maintenance.

👉 Example of prop drilling:

<Parent>
  <Child1 user={user} setUser={setUser} />
    <Child2 user={user} setUser={setUser} />
      <Child3 user={user} setUser={setUser} />
</Parent>

Here, all components receive user and setUser even if only the last one uses it.

🔹 Solution: useContext

React provides Context API with useContext hook to avoid prop drilling by making data global for a tree of components.


👉 🔹 Steps to Use useContext


👉 Step 1: Create Context File (Global Store)

Make a separate file (e.g., UserContext.js) to hold context.

// UserContext.js
import { createContext } from "react";

// Create context
const UserContext = createContext();

export default UserContext;

👉 Step 2: Wrap Components with Provider

Use UserContext.Provider in a parent (usually App.js) and pass values (state + setState).

// App.js
import React, { useState } from "react";
import UserContext from "./UserContext";
import Profile from "./Profile";

function App() {
const [user, setUser] = useState("Nitish");

return (
<UserContext.Provider value={{ user, setUser }}>
<div>
<h1>React useContext Example</h1>
<Profile />
</div>
</UserContext.Provider>
);
}

export default App;

👉 Step 3: Consume Context with useContext

Any child component can directly access user and setUser without prop drilling.

// Profile.js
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

🔹 How It Works?

createContext() → makes a global Context object.

Provider → wraps components and provides the data.

useContext(ContextName) → lets child components directly access data.

No more prop drilling ✅

🔹 Advantages of useContext

Removes prop drilling.

Centralized state management.

Improves readability.

Easy to maintain.

🔹 When to Use?

When multiple components need access to the same state.

When prop drilling becomes messy.

For global states (e.g., theme, user, authentication, language).

🔹 Final Copy-Paste Full Example
// UserContext.js
import { createContext } from "react";
const UserContext = createContext();
export default UserContext;

// App.js
import React, { useState } from "react";
import UserContext from "./UserContext";
import Profile from "./Profile";

function App() {
const [user, setUser] = useState("Nitish");

return (
<UserContext.Provider value={{ user, setUser }}>
<div>
<h1>React useContext Example</h1>
<Profile />
</div>
</UserContext.Provider>
);
}

export default App;

// Profile.js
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
