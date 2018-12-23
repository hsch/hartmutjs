import React, { Component } from "react"

import "./hartmut.css"
import "./AlbumView.css"

class Content extends Component {

    render() {
        const { children } = this.props;
        return (
            <div className={"content"}>
                {children}
            </div>
        )
    }
}

class Description extends Component {

    render() {
        const { children } = this.props;
        return (
            <div className={"sidebar"}>
                {children}
            </div>
        )
    }
}

class Disclaimer extends Component {

    render() {
        const { children } = this.props;
        return (
            <div className={"disclaimer"}>
                {children}
            </div>
        )
    }
}

export default class AlbumView extends Component {

    static Content = Content;
    static Description = Description;
    static Disclaimer = Disclaimer;

    render() {
        const { children } = this.props;
        return (
            <div className={"album-view"}>
                {children}
            </div>
        );
    }
}
