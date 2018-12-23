import React, { Component } from "react"
import "./Panel.css"
import slides from "./Panel-slides.gif"

export default class Panel extends Component {

    render() {
        return (
            <div className="panel">
                <div className="panel-slides"><img src={slides} alt="" /></div>
                <div className="panel-content">{this.props.children}</div>
            </div>
        );
    }
}
