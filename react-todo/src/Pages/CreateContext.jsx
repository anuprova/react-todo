import React, { createContext, useState } from "react";

export const counterContext = createContext();

const CreateContext = ({ children }) => {
  const [count, setCount] = useState(1);
  const valuePassed = { count, setCount };
  return (
    <>
      <counterContext.Provider value={valuePassed}>
        {children}
      </counterContext.Provider>
    </>
  );
};

export default CreateContext;
