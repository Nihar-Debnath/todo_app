import React, { useState } from "react";
import { motion } from "framer-motion";
import "../App.css";

function TodoItem({ todo, onDelete, onToggle, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleEdit = () => {
    if (isEditing && editText.trim() !== "") {
      onEdit(todo.id, editText);
    }
    setIsEditing(!isEditing);
  };

  return (
    <motion.div
      layout
      className={`todo-item ${todo.completed ? "completed" : ""}`}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 200 }}
    >
      {isEditing ? (
        <motion.input
          className="edit-input"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        />
      ) : (
        <motion.span
          onClick={() => onToggle(todo.id)}
          whileTap={{ scale: 0.95 }}
        >
          {todo.text}
        </motion.span>
      )}

      <div className="buttons">
        <button onClick={handleEdit}>{isEditing ? "Save" : "Edit"}</button>
        <button onClick={() => onDelete(todo.id)}>Delete</button>
      </div>
    </motion.div>
  );
}

export default TodoItem;
