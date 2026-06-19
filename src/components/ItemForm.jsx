import { useEffect, useRef, useState } from "react";
import ActionButton from "./ActionButton.jsx";
import TextInput from "./TextInput.jsx";

const emptyForm = {
  name: "",
  category: "Task",
  priority: "Medium"
};

export default function ItemForm({ editingItem, focusRef, onCancelEdit, onSave }) {
  const [formData, setFormData] = useState(emptyForm);
  const noteRef = useRef(null);

  useEffect(() => {
    if (editingItem) {
      setFormData({
        name: editingItem.name,
        category: editingItem.category,
        priority: editingItem.priority
      });
      if (noteRef.current) {
        noteRef.current.value = editingItem.note;
      }
      return;
    }

    setFormData(emptyForm);
    if (noteRef.current) {
      noteRef.current.value = "";
    }
  }, [editingItem]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((currentData) => ({ ...currentData, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const cleanName = formData.name.trim();
    const cleanNote = noteRef.current?.value.trim() || "";

    if (!cleanName || !cleanNote) {
      focusRef.current?.focus();
      return;
    }

    onSave({
      ...formData,
      name: cleanName,
      note: cleanNote
    });

    setFormData(emptyForm);
    if (noteRef.current) {
      noteRef.current.value = "";
    }
    focusRef.current?.focus();
  }

  return (
    <form className="form-panel" onSubmit={handleSubmit}>
      <div className="panel-heading">
        <p>{editingItem ? "Update record" : "New record"}</p>
        <h2>{editingItem ? editingItem.name : "Add Item"}</h2>
      </div>

      <TextInput
        id="item-name"
        inputRef={focusRef}
        label="Name"
        name="name"
        onChange={handleChange}
        placeholder="Enter user, product, or task"
        required
        value={formData.name}
      />

      <div className="field-row">
        <label className="field" htmlFor="category">
          <span>Category</span>
          <select id="category" name="category" onChange={handleChange} value={formData.category}>
            <option>Task</option>
            <option>Product</option>
            <option>User</option>
          </select>
        </label>

        <label className="field" htmlFor="priority">
          <span>Priority</span>
          <select id="priority" name="priority" onChange={handleChange} value={formData.priority}>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </label>
      </div>

      <label className="field" htmlFor="note">
        <span>Details</span>
        <textarea
          defaultValue={editingItem?.note || ""}
          id="note"
          placeholder="This field is uncontrolled and read using useRef"
          ref={noteRef}
          required
          rows="5"
        />
      </label>

      <div className="form-actions">
        <ActionButton icon={editingItem ? "*" : "+"} type="submit">
          {editingItem ? "Save Changes" : "Create Item"}
        </ActionButton>
        {editingItem ? (
          <ActionButton icon="x" onClick={onCancelEdit} variant="ghost">
            Cancel
          </ActionButton>
        ) : null}
      </div>
    </form>
  );
}
