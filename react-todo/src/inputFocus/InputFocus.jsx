import React, { useState, useRef } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

const InputFocus = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleClick = () => {
    if (!formData.name) nameRef.current.focus();
    else if (!formData.email) emailRef.current.focus();
    else if (!formData.password) passwordRef.current.focus();
    console.log("FormData", formData);
  };

  return (
    <>
      <form
        style={{
          display: "flex",
          flexDirection: "column",
          width: "60%",
          alignItems: "center",
        }}
      >
        <TextField
          ref={nameRef}
          label="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          variant="outlined"
          margin="normal"
          fullWidth
        />
        <TextField
          ref={emailRef}
          label="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          variant="outlined"
          margin="normal"
          fullWidth
          type="email"
        />
        <TextField
          ref={passwordRef}
          label="Password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          variant="outlined"
          margin="normal"
          fullWidth
          type="password"
        />
        <Button variant="contained" color="success" onClick={handleClick}>
          Submit
        </Button>
      </form>
    </>
  );
};

export default InputFocus;
