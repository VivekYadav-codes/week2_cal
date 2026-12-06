import "./Display.css";
export default function Display({history, value}){
    return(
        <div className="main-disp">
            <div className="history-disp">
                {history}
            </div>

            <div className="value-disp">
                {value}
            </div>
        </div>
    )
}