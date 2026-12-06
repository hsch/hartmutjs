import { useEffect } from "react"

import Link from "./Link.js"
import { useNavigate } from "./Navigation.js"

import "./hartmut.css"
import "./PhotoView.css"

export function Navigation({ children }) {
    return <div className="navigation">{children}</div>;
}

function isTyping(target) {
    return target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName);
}

// A previous/next link that floats to one side and also follows the given arrow key.
function createLinkComponent(float, key) {

    return function ({ title, href, children }) {
        const navigate = useNavigate();

        useEffect(() => {
            if (!href) {
                return;
            }
            const onKeyDown = (event) => {
                if (event.key !== key || event.metaKey || event.ctrlKey || event.altKey || isTyping(event.target)) {
                    return;
                }
                event.stopPropagation();
                event.preventDefault();
                navigate(href);
            };
            document.addEventListener("keydown", onKeyDown);
            return () => document.removeEventListener("keydown", onKeyDown);
        });

        return (
            <div style={{ float }}>
                <Link title={title} href={href}>{children}</Link>
            </div>
        );
    };
}

export function Content({ children }) {
    return (
        <div className="viewport">
            <div className="content">
                <div className="wrapper">
                    <div className="anchored">{children}</div>
                </div>
            </div>
        </div>
    );
}

export default function PhotoView({ children }) {
    return <div className="photo-view">{children}</div>;
}

PhotoView.Content = Content;
PhotoView.Navigation = Navigation;
PhotoView.Previous = createLinkComponent("left", "ArrowLeft");
PhotoView.Next = createLinkComponent("right", "ArrowRight");
