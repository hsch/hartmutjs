var _createClass = function () { function defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } } return function (Constructor, protoProps, staticProps) { if (protoProps) defineProperties(Constructor.prototype, protoProps); if (staticProps) defineProperties(Constructor, staticProps); return Constructor; }; }();

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _possibleConstructorReturn(self, call) { if (!self) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return call && (typeof call === "object" || typeof call === "function") ? call : self; }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function, not " + typeof superClass); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, enumerable: false, writable: true, configurable: true } }); if (superClass) Object.setPrototypeOf ? Object.setPrototypeOf(subClass, superClass) : subClass.__proto__ = superClass; }

import React, { Component } from "react";

import "./hartmut.css";
import "./AlbumView.css";

var Content = function (_Component) {
    _inherits(Content, _Component);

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
                { className: "content" },
                children
            );
        }
    }]);

    return Content;
}(Component);

var Description = function (_Component2) {
    _inherits(Description, _Component2);

    function Description() {
        _classCallCheck(this, Description);

        return _possibleConstructorReturn(this, (Description.__proto__ || Object.getPrototypeOf(Description)).apply(this, arguments));
    }

    _createClass(Description, [{
        key: "render",
        value: function render() {
            var children = this.props.children;

            return React.createElement(
                "div",
                { className: "sidebar" },
                children
            );
        }
    }]);

    return Description;
}(Component);

var Disclaimer = function (_Component3) {
    _inherits(Disclaimer, _Component3);

    function Disclaimer() {
        _classCallCheck(this, Disclaimer);

        return _possibleConstructorReturn(this, (Disclaimer.__proto__ || Object.getPrototypeOf(Disclaimer)).apply(this, arguments));
    }

    _createClass(Disclaimer, [{
        key: "render",
        value: function render() {
            var children = this.props.children;

            return React.createElement(
                "div",
                { className: "disclaimer" },
                children
            );
        }
    }]);

    return Disclaimer;
}(Component);

var AlbumView = function (_Component4) {
    _inherits(AlbumView, _Component4);

    function AlbumView() {
        _classCallCheck(this, AlbumView);

        return _possibleConstructorReturn(this, (AlbumView.__proto__ || Object.getPrototypeOf(AlbumView)).apply(this, arguments));
    }

    _createClass(AlbumView, [{
        key: "render",
        value: function render() {
            var children = this.props.children;

            return React.createElement(
                "div",
                { className: "album-view" },
                children
            );
        }
    }]);

    return AlbumView;
}(Component);

AlbumView.Content = Content;
AlbumView.Description = Description;
AlbumView.Disclaimer = Disclaimer;
export default AlbumView;