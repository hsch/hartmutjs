import "./hartmut.css"
import "./AlbumView.css"

function Content({ children }) {
    return <div className="content">{children}</div>;
}

function Description({ children }) {
    return <div className="sidebar">{children}</div>;
}

function Disclaimer({ children }) {
    return <div className="disclaimer">{children}</div>;
}

export default function AlbumView({ children }) {
    return <div className="album-view">{children}</div>;
}

AlbumView.Content = Content;
AlbumView.Description = Description;
AlbumView.Disclaimer = Disclaimer;
