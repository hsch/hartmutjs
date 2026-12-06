import { Children, useEffect, useRef } from "react"
import "./NavBar.css"

function withDelimiters(arr, delimiter) {
    return arr.flatMap((x, i) => (i === 0 ? [x] : [delimiter(i - 1), x]));
}

export default function NavBar({ children }) {
    const ref = useRef(null);

    // The breadcrumbs double as the document title.
    useEffect(() => {
        document.title = ref.current.innerText;
    });

    const actualChildren = Children.toArray(children).filter(
        (child) => Children.count(child.props.children) > 0
    );
    const breadcrumbs = withDelimiters(actualChildren, (key) => <span key={key}> &gt; </span>);
    return <div className="navbar" ref={ref}>{breadcrumbs}</div>;
}

NavBar.withDelimiters = withDelimiters;
