import React, { Component } from "react"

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


function createLinkClass(float) {

    return class extends Component {

        render() {
            const { title, href, children } = this.props;
            return (
                <div style={{ float }}>
                    <Link title={title} href={href}>{children}</Link>
                </div>
            );
        }
    };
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
    static Previous = createLinkClass("left");
    static Next = createLinkClass("right");;

    render() {
        const { children } = this.props;
        return (
            <div className={"body photo-view"}>
                {children}
            </div>
        );
    }
}
