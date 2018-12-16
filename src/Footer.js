import React, { Component } from "react"
import "./Footer.css"

export default class Footer extends Component {

    render() {
        const { children } = this.props;
        return (
            <div className={"footer disclaimer"}>
                {children}
            </div>
        );
    }
}
