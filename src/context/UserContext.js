
import React, { createContext, useContext, useState } from "react";

const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState({
    name: "Usuario LOOKLY",
    email: "usuario@email.com",
    phone: "",
  });

  const updateUser = (newData) => {
    setUser((currentUser) => ({
      ...currentUser,
      ...newData,
    }));
  };

  return (
    <UserContext.Provider value={{ user, updateUser }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
