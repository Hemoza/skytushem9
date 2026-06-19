import ActionButton from "./ActionButton.jsx";

const priorityClass = {
  High: "priority-high",
  Medium: "priority-medium",
  Low: "priority-low"
};

export default function ItemCard({ item, onDelete, onEdit }) {
  return (
    <article className="item-card">
      <div className="item-card-top">
        <span className={`category-badge ${item.category.toLowerCase()}`}>{item.category}</span>
        <span className={`priority-badge ${priorityClass[item.priority]}`}>{item.priority}</span>
      </div>

      <h3>{item.name}</h3>
      <p>{item.note}</p>

      <div className="item-card-footer">
        <time dateTime={item.createdAt}>
          {new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(
            new Date(item.createdAt)
          )}
        </time>
        <div className="item-actions">
          <ActionButton icon="E" onClick={() => onEdit(item)} variant="secondary">
            Edit
          </ActionButton>
          <ActionButton icon="-" onClick={() => onDelete(item.id)} variant="danger">
            Delete
          </ActionButton>
        </div>
      </div>
    </article>
  );
}
