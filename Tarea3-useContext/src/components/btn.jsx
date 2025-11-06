import "./btn.css";

export function Btn({ type, children, onClick, difference }) {
    return (
        <button className={`btn btn__${type} ${difference}`} onClick={onClick}>
            {children}
        </button>
    );
}