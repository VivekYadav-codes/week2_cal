import Button from "./Button";
import "./Keypad.css"
export default function Keypad({onButtonClick}) {
        const keys = [
            "C", "DEL", "/",
            "7", "8", "9", "*",
            "4", "5", "6", "-",
            "1", "2", "3", "+",
            "0", ".", "="
        ];
    return (
        <div className="keypad">
            {keys.map((key) => (
                <Button
                    key={key}
                    label={key}
                    extraClass={
                        key ==="C" ? "specific-clear":
                        key === "0" ? "wide-btn" :
                        key === "DEL" ? "delete-btn" :
                        ["+", "-", "*", "/"].includes(key) ? "operator-btn" :
                        key === "=" ? "equals-btn" : ""
                    }
                    onClick={() => onButtonClick(key)}
                />
            ))}
        </div>
    );
}