import React, { Component } from "react"
import "./Gallery.css"

export default class Gallery extends Component {

    render() {
        return (
            <div className="gallery">{this.props.children}</div>
        );
    }
}