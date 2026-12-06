import "./Panel.css"
import slides from "./Panel-slides.gif"

export default function Panel({ children }) {
    return (
        <div className="panel">
            <div className="panel-slides"><img src={slides} alt="" /></div>
            <div className="panel-content">{children}</div>
        </div>
    );
}
