import { useContext, useState } from "react";
import { TodoContext } from "./TodoContext";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";

const TodoInput = () => {
  const [text, setText] = useState("");
  const { dispatch } = useContext(TodoContext);

  const handleAdd = () => {
    if (text.trim()) {
      dispatch({ type: "ADD_TODO", payload: text });
      setText("");
    }
  };

  return (
    <Box display="flex" alignItems="center" gap={2} mb={3}>
      <TextField
        variant="outlined"
        size="small"
        label="Add todo"
        value={text}
        onChange={(e) => setText(e.target.value)}
        fullWidth
      />
      <Button variant="contained" color="primary" onClick={handleAdd} sx={{ height: 40 }}>
        Add
      </Button>
    </Box>
  );
};

export default TodoInput;
