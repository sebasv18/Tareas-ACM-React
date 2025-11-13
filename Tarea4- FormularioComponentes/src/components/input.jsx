export function Input({ type, className, name, value, placeholder, onChange }) {
    return (
        <input
            type = {type}
            className = {`input input__${className}`}
            name = {name}
            value = {value}
            placeholder = {placeholder}
            onChange = {onChange}
        />
    );
}