import { useState } from "react";
import Keypad from "./components/Keypad";
import Display from "./components/Display";
import { computeResult } from "./utils/calculator";
import "./App.css";

function App(){
  const [currentValue, setCurrentValue] = useState("0");
  const [previousValue, setPreviousValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [history, setHistory] = useState("");
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);

  function handleButtonClick(key) {
   
    if(key >= "0" && key <= "9") {
      if(waitingForNewValue) {
        setCurrentValue(key);
        setWaitingForNewValue(false);
      }
      else {
        setCurrentValue(currentValue === "0" ? key : currentValue + key);
      }
      return;
    }
 
    if(key === "C") {
      setCurrentValue("0");
      setPreviousValue(null);
      setOperator(null);
      setHistory("");
      setWaitingForNewValue(false);
      return;
    }

  
    if(key === "DEL") {
      if(waitingForNewValue) return;

      setCurrentValue(
        currentValue.length > 1 ? currentValue.slice(0, -1) : "0"
      );
      return;
    }

    if(key === ".") {
      if(waitingForNewValue) {
        setCurrentValue("0.");
        setWaitingForNewValue(false);
      }
      else if(!currentValue.includes(".")) {
        setCurrentValue(currentValue + ".");
      }
      return;
    }

    if(["+", "-", "*", "/"].includes(key)) {
      if(operator && !waitingForNewValue) {
        const result = computeResult(previousValue, currentValue, operator);

        if(result === "Cannot divide by 0") {
          setCurrentValue(result);
          setPreviousValue(null);
          setOperator(null);
          setHistory("");
          setWaitingForNewValue(true);
          return;
        }

        setCurrentValue(result);
        setPreviousValue(result);
        setHistory(result + " " + key);
      }
      else {
        setPreviousValue(currentValue);
        setHistory(currentValue + " " + key);
      }

      setOperator(key);
      setWaitingForNewValue(true);
      return;
    }

    if(key === "=") {
      if(operator && previousValue !== null) {
        const result = computeResult(previousValue, currentValue, operator);

        setHistory(previousValue + " " + operator + " " + currentValue + " =");
        setCurrentValue(result);
        setPreviousValue(null);
        setOperator(null);
        setWaitingForNewValue(true);
      }
    }
  }

  return(
    <div className="calculator">
      <h2>Calculator</h2>
      <Display
        history={history}
        value={currentValue}
      />
      <Keypad
        onButtonClick={handleButtonClick}
      />
    </div>
  );
}

export default App;