import React from "react";
import logo from './assets/react.svg';
import "./App.css";

const currentYear = function() {
	return new Date().getFullYear();
}

function App() {
	return React.createElement(
		"div",
		{
			className: "App"
		},
		React.createElement(
			"header",
			{
				className: "App-header"
			},
			React.createElement(
				"img",
				{
					src: logo,
					className: "App-logo",
					alt: logo
				}
			),
			React.createElement(
				"p",
				null,
				"Edit ",
				React.createElement(
					"code",
					null,
					"src/App.js"
				),
				" and save to reload."
			),
			React.createElement(
				"a",
				{
					className: "App-link",
					href: "https://reactjs.org",
					target: "_blank",
					rel: "noopener noreferrer"
				},
				"Learn React"
			),
			React.createElement(
				"div",
				null,
				currentYear()
			)
		)
	);
}

export default App
