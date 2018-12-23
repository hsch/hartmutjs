import React, { Component } from "react"
import "./NavBar.css"

export default class NavBar extends Component {

    static withDelimiters = (arr, delimiter) => {
        if (arr.length === 0) {
            return [];
        }
        return arr.slice(1).reduce(function(xs, x, i) {
            return xs.concat([ delimiter(i), x ]);
        }, [ arr[0] ]);
    };

    setTitle = (ref) => {
        if (ref) {
            document.title = ref.innerText;
        }
    };

    render() {
        const { children } = this.props;
        const actualChildren = React.Children.toArray(children).filter((child) => {
            return React.Children.count(child.props.children) > 0;
        });
        const breadcrumbs = NavBar.withDelimiters(actualChildren, (key) => <span key={key}> > </span>);
        return (
            <div className={"navbar"} ref={this.setTitle}>{breadcrumbs}</div>
        );
    }
}
