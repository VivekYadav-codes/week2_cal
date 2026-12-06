import "./Button.css";
export default function Button({label, extraClass, onClick}) {
    return (
        <button
        className={extraClass}
        onClick={onClick}>
            {label}
            </button>
    )
}