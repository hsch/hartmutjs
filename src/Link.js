import { isExternal, useNavigate } from "./Navigation.js"

export default function Link({ href, title, style, children }) {
    const navigate = useNavigate();

    if (!href) {
        return <>{children}</>;
    }

    const onClick = (e) => {
        e.stopPropagation();
        // Leave modified clicks (new tab/window, download) and external links to the browser.
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || isExternal(href)) {
            return;
        }
        e.preventDefault();
        navigate(href);
    };

    return <a href={href} title={title} style={style} onClick={onClick}>{children}</a>;
}
