import React from "react"
import ReactDOM from "react-dom/client"

const root = ReactDOM.createRoot(document.getElementById("root"))

const reactComponent = React.createElement("h2", {}, "Hello World")
root.render(reactComponent)
