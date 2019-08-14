import React, { Component } from "react"
import { withRouter } from "react-router"

export default withRouter(class Link extends Component {

    onClick = (e) => {
        e.stopPropagation();
        e.preventDefault();
        const { location, history, href } = this.props;
        if (href.startsWith("https://")) {
            console.info("Old school nav", { href });
            window.location.href = href;
            return;
        }
        const currentHref = location.pathname + location.search;
        if (currentHref === href) {
            console.info("Ignoring navigation.", { currentHref, href });
            return;
        }
        console.info("Navigating...", { href });
        history.push(href);
    };

    render() {
        const { href, title, style, children } = this.props;
        if (href) {
            return (
                <a href={href} title={title} style={style} onClick={this.onClick}>{children}</a>
            );
        }
        else {
            return [children];
        }
    }
});
