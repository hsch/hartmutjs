import { Children, useEffect, useState } from "react"
import classNames from "classnames"

import Link from "./Link.js"

import "./Photo.css"

// A transparent placeholder with the photo's dimensions, so the layout doesn't jump.
function placeholder(width, height) {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    return canvas.toDataURL();
}

function InternalPhoto({ width, height, src, title }) {
    const [placeholderSrc, setPlaceholderSrc] = useState();
    const [initialising, setInitialising] = useState(true);
    const [backgroundUrl, setBackgroundUrl] = useState(null);

    useEffect(() => {
        setPlaceholderSrc(placeholder(width, height));
        setBackgroundUrl(null);
        let cancelled = false;
        const image = new Image();
        // Defer by a tick so the "initialising" state renders before the fade-in starts.
        const timeout = window.setTimeout(() => {
            setInitialising(false);
            image.onload = () => {
                if (!cancelled) {
                    setBackgroundUrl(src);
                }
            };
            image.src = src;
        });
        return () => {
            cancelled = true;
            window.clearTimeout(timeout);
            image.onload = null;
        };
    }, [width, height, src]);

    const loading = backgroundUrl === null;
    const className = classNames({ loading, initialising, "with-border": true });
    const style = loading ? {} : { backgroundImage: "url('" + backgroundUrl + "')" };
    return <img className={className} src={placeholderSrc} style={style} alt={title} />;
}

function InternalLinkPhoto(props) {
    return (
        <Link {...props} style={{ border: "none", fontSize: 0 }}>
            <InternalPhoto {...props} />
        </Link>
    );
}

export default function Photo(props) {
    const { children } = props;
    if (Children.count(children) === 0) {
        return <InternalLinkPhoto {...props} />;
    }
    return (
        <div className="album-link">
            <InternalLinkPhoto {...props} />
            {children}
        </div>
    );
}
