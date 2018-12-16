import React, { Component } from "react"

export default class NavBar extends Component {

    static withDelimiters = (arr, delimiter) => {
        if (arr.length === 0) {
            return [];
        }
        return arr.slice(1).reduce(function(xs, x, i) {
            return xs.concat([ delimiter(i), x ]);
        }, [ arr[0] ]);
    };

    render() {
        const { children } = this.props;
        const actualChildren = React.Children.toArray(children).filter((child) => {
            return React.Children.count(child.props.children) > 0;
        });
        const breadcrumbs = NavBar.withDelimiters(actualChildren, (key) => <span key={key}> > </span>);
        return (
            <div id="navbar" className="navbar">{breadcrumbs}</div>
        );
    }
}
