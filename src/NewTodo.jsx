import { useState } from "react";

export const NewTodoForm = ({ onSubmit }) => {
  const [newItem, setNewItem] = useState("");

  function handlesSubmit(e) {
    e.preventDefault();

    if (newItem === "") return;

    onSubmit(newItem);

    setNewItem("");
  }

  return (
    <form onSubmit={handlesSubmit} className="new-item-form">
      <div className="form-row">
        <label htmlFor="item" className="label">
          New Item
        </label>

        <input
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          type="text"
          id="item"
        />
      </div>

      <button className="btn">Add</button>
    </form>
  );
};