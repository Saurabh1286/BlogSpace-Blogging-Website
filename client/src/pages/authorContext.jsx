import React, { createContext, useContext, useEffect, useState } from "react";

export const authorContext = createContext();

export const AuthorProvider = ({ children }) => {
  const API = "http://localhost:5000/api";

  // Load saved state from localStorage (if available)
  const storedAuthor = JSON.parse(localStorage.getItem("author"));
  const storedLogin = localStorage.getItem("isLoggedIn") === "true";

  const [isLoggedIn, setLogin] = useState(storedLogin);
  const [author, setAuthor] = useState(
    storedAuthor || {
      user: "None",
      id: "None",
      name: "None",
      bio: "None",
    }
  );

  // Persist author and login state
  useEffect(() => {
    localStorage.setItem("author", JSON.stringify(author));
    localStorage.setItem("isLoggedIn", isLoggedIn);
    console.log("Updated Auth:", author);
  }, [author, isLoggedIn]);

  // ✅ Logout function
  const logout = () => {
    localStorage.removeItem("author");
    localStorage.removeItem("isLoggedIn");
    setAuthor({
      user: "None",
      id: "None",
      name: "None",
      bio: "None",
    });
    setLogin(false);
    
    console.log("User logged out");
  };

  return (
    <authorContext.Provider
      value={{
        API,
        isLoggedIn,
        setLogin,
        author,
        setAuthor,
        logout, // expose the logout function
      }}
    >
      {children}
    </authorContext.Provider>
  );
};
