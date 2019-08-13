var _createClass = function () { function defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } } return function (Constructor, protoProps, staticProps) { if (protoProps) defineProperties(Constructor.prototype, protoProps); if (staticProps) defineProperties(Constructor, staticProps); return Constructor; }; }();

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _possibleConstructorReturn(self, call) { if (!self) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return call && (typeof call === "object" || typeof call === "function") ? call : self; }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function, not " + typeof superClass); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, enumerable: false, writable: true, configurable: true } }); if (superClass) Object.setPrototypeOf ? Object.setPrototypeOf(subClass, superClass) : subClass.__proto__ = superClass; }

import React, { Component } from "react";
import { withRouter } from "react-router";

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

function createLinkClass(float, key) {

    return withRouter(function (_Component2) {
        _inherits(_class2, _Component2);

        function _class2() {
            var _ref;

            var _temp, _this2, _ret;

            _classCallCheck(this, _class2);

            for (var _len = arguments.length, args = Array(_len), _key = 0; _key < _len; _key++) {
                args[_key] = arguments[_key];
            }

            return _ret = (_temp = (_this2 = _possibleConstructorReturn(this, (_ref = _class2.__proto__ || Object.getPrototypeOf(_class2)).call.apply(_ref, [this].concat(args))), _this2), _this2.onKeyDown = function (event) {
                var _this2$props = _this2.props,
                    history = _this2$props.history,
                    href = _this2$props.href;

                console.info("keypress", { eventKey: event.key, key: key });
                if (event.key === key) {
                    event.stopPropagation();
                    event.preventDefault();
                    history.push(href);
                }
            }, _temp), _possibleConstructorReturn(_this2, _ret);
        }

        _createClass(_class2, [{
            key: "componentDidMount",
            value: function componentDidMount() {
                document.addEventListener("keydown", this.onKeyDown);
            }
        }, {
            key: "componentWillUnmount",
            value: function componentWillUnmount() {
                document.removeEventListener("keydown", this.onKeyDown);
            }
        }, {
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

        return _class2;
    }(Component));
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
                { className: "photo-view" },
                children
            );
        }
    }]);

    return PhotoView;
}(Component);

PhotoView.Content = Content;
PhotoView.Navigation = Navigation;
PhotoView.Previous = createLinkClass("left", "ArrowLeft");
PhotoView.Next = createLinkClass("right", "ArrowRight");
export default PhotoView;