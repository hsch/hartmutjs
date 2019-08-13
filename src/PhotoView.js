import React, { Component } from "react"
import { withRouter } from "react-router"

import Link from "./Link"

import "./hartmut.css"
import "./PhotoView.css"

export class Navigation extends Component {

    render() {
        const { children } = this.props;
        return (
            <div className={"navigation"}>{children}</div>
        );
    }
}


function createLinkClass(float, key) {

    return withRouter(class extends Component {

        componentDidMount() {
            document.addEventListener("keydown", this.onKeyDown);
        }

        componentWillUnmount() {
            document.removeEventListener("keydown", this.onKeyDown);
        }

        onKeyDown = (event) => {
            const { history, href } = this.props;
            if (event.key === key) {
                event.stopPropagation();
                event.preventDefault();
                history.push(href);
            }
        };

        render() {
            const { title, href, children } = this.props;
            return (
                <div style={{ float }}>
                    <Link title={title} href={href}>{children}</Link>
                </div>
            );
        }
    });
}


export class Content extends Component {

    render() {
        const { children } = this.props;
        return (
            <div className={"viewport"}>
                <div className={"content"}>
                    <div className={"wrapper"}>
                        <div className={"anchored"}>{children}</div>
                    </div>
                </div>
            </div>
        );
    }
}

export default class PhotoView extends Component {

    static Content = Content;
    static Navigation = Navigation;
    static Previous = createLinkClass("left", "ArrowLeft");
    static Next = createLinkClass("right", "ArrowRight");

    render() {
        const { children } = this.props;
        return (
            <div className={"photo-view"}>
                {children}
            </div>
        );
    }
}
