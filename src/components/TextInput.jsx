export default function TextInput({ label, id, inputRef, ...props }) {
  return (
    <label className="field" htmlFor={id}>
      <span>{label}</span>
      <input id={id} ref={inputRef} {...props} />
    </label>
  );
}
