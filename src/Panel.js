import React, { Component } from "react"

export default class Panel extends Component {
    render() {
        return (
            <div className="panel">
                <div className="panel-slides"><img src={"/slides.gif"} alt="" /></div>
                <div className="panel-content">{this.props.children}</div>
            </div>
        );
    }
}
