import React, { Component } from "react"
import classNames from "classnames"

import Link from "./Link"

import "./Photo.css"

class InternalPhoto extends Component {

    constructor(props) {
        super(props);
        const { width, height } = this.props;
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const src  = canvas.toDataURL();
        this.state = { src, loading: true };
    }

    componentDidMount() {
        const image = new Image();
        const { src  } = this.props;
        image.onload = () => {
            this.setState({ src, loading: false });
        };
        image.src = src;
    }

    render() {
        const { title } = this.props;
        const { src, loading } = this.state;
        const className = classNames({ loading, "with-border": true });
        return (
            <img className={className}
                 src={src}
                 alt={title} />
        );
    }
}

class InternalLinkPhoto extends Component {

    render() {
        return (
            <Link {...this.props} style={{ border: "none", fontSize: 0 }}>
                <InternalPhoto {...this.props} />
            </Link>
        );
    }
}

export default class Photo extends Component {

    render() {
        const { children } = this.props;
        if (React.Children.count(children) === 0) {
            return (
                <InternalLinkPhoto {...this.props} />
            );
        }
        else {
            return (
                <div className="album-link">
                    <InternalLinkPhoto {...this.props} />
                    {children}
                </div>
            );
        }
    }
}