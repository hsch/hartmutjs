import React, { Component } from "react"

import "./hartmut.css"
import "./SimpleView.css"
import "./NavBar.css"

export class Content extends Component {

    render() {
        const { children } = this.props;
        return (
            <div className={"viewport"}>
                <div className={"content"}>{children}</div>
            </div>
        );
    }
}

export default class SimpleView extends Component {

    static Content = Content;

    render() {
        const { children } = this.props;
        return (
            <div className={"body simple-view"}>
                {children}
            </div>
        );
    }
}
