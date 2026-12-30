const Input = ({
  label,
  name,
  id,
  type = "text",
  placeholder = "type here",
  handleChange,
}) => {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input
        name={name}
        id={id}
        type={type}
        placeholder={placeholder}
        onChange={handleChange}

        //? onchange={handleChange}
      />
    </div>
  );
};

export default Input;
