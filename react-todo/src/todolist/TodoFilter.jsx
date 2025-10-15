import { useContext } from "react";
import { TodoContext } from "./TodoContext";
import ButtonGroup from "@mui/material/ButtonGroup";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";

const TodoFilter = () => {
  const {
    state: { filter },
    dispatch,
  } = useContext(TodoContext);

  return (
    <Box mt={3}>
      <ButtonGroup variant="outlined">
        <Button
          onClick={() => dispatch({ type: "SET_FILTER", payload: "ALL" })}
          variant={filter === "ALL" ? "contained" : "outlined"}
        >
          All
        </Button>
        <Button
          onClick={() => dispatch({ type: "SET_FILTER", payload: "ACTIVE" })}
          variant={filter === "ACTIVE" ? "contained" : "outlined"}
        >
          Active
        </Button>
        <Button
          onClick={() => dispatch({ type: "SET_FILTER", payload: "COMPLETED" })}
          variant={filter === "COMPLETED" ? "contained" : "outlined"}
        >
          Completed
        </Button>
      </ButtonGroup>
    </Box>
  );
};

export default TodoFilter;
