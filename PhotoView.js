var _createClass = function () { function defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } } return function (Constructor, protoProps, staticProps) { if (protoProps) defineProperties(Constructor.prototype, protoProps); if (staticProps) defineProperties(Constructor, staticProps); return Constructor; }; }();

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _possibleConstructorReturn(self, call) { if (!self) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return call && (typeof call === "object" || typeof call === "function") ? call : self; }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function, not " + typeof superClass); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, enumerable: false, writable: true, configurable: true } }); if (superClass) Object.setPrototypeOf ? Object.setPrototypeOf(subClass, superClass) : subClass.__proto__ = superClass; }

import React, { Component } from "react";

import Link from "./Link";

import "./hartmut.css";
import "./PhotoView.css";

export var Navigation = function (_Component) {
    _inherits(Navigation, _Component);

    function Navigation() {
        _classCallCheck(this, Navigation);

        return _possibleConstructorReturn(this, (Navigation.__proto__ || Object.getPrototypeOf(Navigation)).apply(this, arguments));
    }

    _createClass(Navigation, [{
        key: "render",
        value: function render() {
            var children = this.props.children;

            return React.createElement(
                "div",
                { className: "navigation" },
                children
            );
        }
    }]);

    return Navigation;
}(Component);

function createLinkClass(float) {

    return function (_Component2) {
        _inherits(_class, _Component2);

        function _class() {
            _classCallCheck(this, _class);

            return _possibleConstructorReturn(this, (_class.__proto__ || Object.getPrototypeOf(_class)).apply(this, arguments));
        }

        _createClass(_class, [{
            key: "render",
            value: function render() {
                var _props = this.props,
                    title = _props.title,
                    href = _props.href,
                    children = _props.children;

                return React.createElement(
                    "div",
                    { style: { float: float } },
                    React.createElement(
                        Link,
                        { title: title, href: href },
                        children
                    )
                );
            }
        }]);

        return _class;
    }(Component);
}

export var Content = function (_Component3) {
    _inherits(Content, _Component3);

    function Content() {
        _classCallCheck(this, Content);

        return _possibleConstructorReturn(this, (Content.__proto__ || Object.getPrototypeOf(Content)).apply(this, arguments));
    }

    _createClass(Content, [{
        key: "render",
        value: function render() {
            var children = this.props.children;

            return React.createElement(
                "div",
                { className: "viewport" },
                React.createElement(
                    "div",
                    { className: "content" },
                    React.createElement(
                        "div",
                        { className: "wrapper" },
                        React.createElement(
                            "div",
                            { className: "anchored" },
                            children
                        )
                    )
                )
            );
        }
    }]);

    return Content;
}(Component);

var PhotoView = function (_Component4) {
    _inherits(PhotoView, _Component4);

    function PhotoView() {
        _classCallCheck(this, PhotoView);

        return _possibleConstructorReturn(this, (PhotoView.__proto__ || Object.getPrototypeOf(PhotoView)).apply(this, arguments));
    }

    _createClass(PhotoView, [{
        key: "render",
        value: function render() {
            var children = this.props.children;

            return React.createElement(
                "div",
                { className: "body photo-view" },
                children
            );
        }
    }]);

    return PhotoView;
}(Component);

PhotoView.Content = Content;
PhotoView.Navigation = Navigation;
PhotoView.Previous = createLinkClass("left");
PhotoView.Next = createLinkClass("right");
export default PhotoView;