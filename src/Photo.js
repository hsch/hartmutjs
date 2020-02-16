import React, { Component } from "react"
import classNames from "classnames"

import Link from "./Link"

import "./Photo.css"

class InternalPhoto extends Component {

    state = { loading: true, initialising: true };

    constructor(props) {
        super(props);
    }

    componentDidMount() {

        const { width, height, src } = this.props;

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const data  = canvas.toDataURL();
        this.setState({ src: data });

        window.setTimeout(() => {
            this.setState({loading: true, initialising: false});
            const image = new Image();
            image.onload = () => {
                this.setState({backgroundUrl: src, loading: false});
            };
            image.src = src;
        });
    }

    render() {
        const { title } = this.props;
        const { src, backgroundUrl, initialising, loading } = this.state;
        const className = classNames({ loading, initialising,  "with-border": true });
        const style = loading ? {} : { backgroundImage: "url('" + backgroundUrl + "')" };
        return (
            <img className={className}
                 src={src}
                 style={style}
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
