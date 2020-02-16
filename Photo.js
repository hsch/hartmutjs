var _createClass = function () { function defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } } return function (Constructor, protoProps, staticProps) { if (protoProps) defineProperties(Constructor.prototype, protoProps); if (staticProps) defineProperties(Constructor, staticProps); return Constructor; }; }();

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _possibleConstructorReturn(self, call) { if (!self) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return call && (typeof call === "object" || typeof call === "function") ? call : self; }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function, not " + typeof superClass); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, enumerable: false, writable: true, configurable: true } }); if (superClass) Object.setPrototypeOf ? Object.setPrototypeOf(subClass, superClass) : subClass.__proto__ = superClass; }

import React, { Component } from "react";
import classNames from "classnames";

import Link from "./Link";

import "./Photo.css";

var InternalPhoto = function (_Component) {
    _inherits(InternalPhoto, _Component);

    function InternalPhoto(props) {
        _classCallCheck(this, InternalPhoto);

        var _this = _possibleConstructorReturn(this, (InternalPhoto.__proto__ || Object.getPrototypeOf(InternalPhoto)).call(this, props));

        _this.state = { loading: true, initialising: true };
        return _this;
    }

    _createClass(InternalPhoto, [{
        key: "componentDidMount",
        value: function componentDidMount() {
            var _this2 = this;

            var _props = this.props,
                width = _props.width,
                height = _props.height,
                src = _props.src;


            var canvas = document.createElement("canvas");
            canvas.width = width;
            canvas.height = height;
            var data = canvas.toDataURL();
            this.setState({ src: data });

            window.setTimeout(function () {
                _this2.setState({ loading: true, initialising: false });
                var image = new Image();
                image.onload = function () {
                    _this2.setState({ backgroundUrl: src, loading: false });
                };
                image.src = src;
            });
        }
    }, {
        key: "render",
        value: function render() {
            var title = this.props.title;
            var _state = this.state,
                src = _state.src,
                backgroundUrl = _state.backgroundUrl,
                initialising = _state.initialising,
                loading = _state.loading;

            var className = classNames({ loading: loading, initialising: initialising, "with-border": true });
            var style = loading ? {} : { backgroundImage: "url('" + backgroundUrl + "')" };
            return React.createElement("img", { className: className,
                src: src,
                style: style,
                alt: title });
        }
    }]);

    return InternalPhoto;
}(Component);

var InternalLinkPhoto = function (_Component2) {
    _inherits(InternalLinkPhoto, _Component2);

    function InternalLinkPhoto() {
        _classCallCheck(this, InternalLinkPhoto);

        return _possibleConstructorReturn(this, (InternalLinkPhoto.__proto__ || Object.getPrototypeOf(InternalLinkPhoto)).apply(this, arguments));
    }

    _createClass(InternalLinkPhoto, [{
        key: "render",
        value: function render() {
            return React.createElement(
                Link,
                Object.assign({}, this.props, { style: { border: "none", fontSize: 0 } }),
                React.createElement(InternalPhoto, this.props)
            );
        }
    }]);

    return InternalLinkPhoto;
}(Component);

var Photo = function (_Component3) {
    _inherits(Photo, _Component3);

    function Photo() {
        _classCallCheck(this, Photo);

        return _possibleConstructorReturn(this, (Photo.__proto__ || Object.getPrototypeOf(Photo)).apply(this, arguments));
    }

    _createClass(Photo, [{
        key: "render",
        value: function render() {
            var children = this.props.children;

            if (React.Children.count(children) === 0) {
                return React.createElement(InternalLinkPhoto, this.props);
            } else {
                return React.createElement(
                    "div",
                    { className: "album-link" },
                    React.createElement(InternalLinkPhoto, this.props),
                    children
                );
            }
        }
    }]);

    return Photo;
}(Component);

export default Photo;