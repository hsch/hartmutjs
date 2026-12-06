import "./hartmut.css"
import "./SimpleView.css"
import "./NavBar.css"

export function Content({ children }) {
    return (
        <div className="viewport">
            <div className="content">{children}</div>
        </div>
    );
}

export default function SimpleView({ children }) {
    return <div className="body simple-view">{children}</div>;
}

SimpleView.Content = Content;
