import { useContext } from "react";
import { TodoContext } from "./TodoContext";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import IconButton from "@mui/material/IconButton";
import Checkbox from "@mui/material/Checkbox";
import DeleteIcon from "@mui/icons-material/Delete";
import Paper from "@mui/material/Paper";
import Divider from "@mui/material/Divider";

const TodoList = () => {
  const {
    state: { todos, filter },
    dispatch,
  } = useContext(TodoContext);

  const filteredTodos = todos.filter((todo) => {
    if (filter === "ACTIVE") return !todo.completed;
    if (filter === "COMPLETED") return todo.completed;
    return true;
  });

  if (filteredTodos.length === 0) {
    return (
      <Paper sx={{ p: 2, textAlign: "center", color: "text.secondary", mt: 2 }}>
        No todos found.
      </Paper>
    );
  }

  return (
    <Paper elevation={2} sx={{ mt: 2 }}>
      <List>
        {filteredTodos.map((todo) => (
          <div key={todo.id}>
            <ListItem
              secondaryAction={
                <IconButton
                  edge="end"
                  color="error"
                  onClick={() => dispatch({ type: "REMOVE_TODO", payload: todo.id })}
                >
                  <DeleteIcon />
                </IconButton>
              }
            >
              <Checkbox
                checked={todo.completed}
                onChange={() => dispatch({ type: "TOGGLE_TODO", payload: todo.id })}
              />
              <ListItemText
                primary={todo.text}
                sx={{
                  textDecoration: todo.completed ? "line-through" : "none",
                  color: todo.completed ? "text.disabled" : "text.primary",
                }}
              />
            </ListItem>
            <Divider />
          </div>
        ))}
      </List>
    </Paper>
  );
};

export default TodoList;
