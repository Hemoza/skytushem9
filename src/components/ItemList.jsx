import ActionButton from "./ActionButton.jsx";
import ItemCard from "./ItemCard.jsx";

const filters = ["All", "User", "Product", "Task"];

export default function ItemList({
  filter,
  items,
  onDelete,
  onEdit,
  onFilterChange,
  statusMessage
}) {
  return (
    <section className="list-panel">
      <div className="panel-heading list-heading">
        <div>
          <p>Inventory stream</p>
          <h2>Items</h2>
        </div>
        <span className="sync-pill">{statusMessage}</span>
      </div>

      <div className="filter-tabs" aria-label="Filter items">
        {filters.map((filterName) => (
          <ActionButton
            className={filter === filterName ? "is-active" : ""}
            key={filterName}
            onClick={() => onFilterChange(filterName)}
            variant="tab"
          >
            {filterName}
          </ActionButton>
        ))}
      </div>

      <div className="item-stack">
        {items.length ? (
          items.map((item) => (
            <ItemCard item={item} key={item.id} onDelete={onDelete} onEdit={onEdit} />
          ))
        ) : (
          <div className="empty-state">
            <strong>No items found</strong>
            <span>Change the filter or create a new record.</span>
          </div>
        )}
      </div>
    </section>
  );
}
