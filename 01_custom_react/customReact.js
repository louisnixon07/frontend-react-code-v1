function customRender(mainContainer, reactElement) {
    const docElement = document.createElement("a");

    docElement.innerHTML = reactElement.children;

    // docElement.setAttribute("href", reactElement.props.href)
    // docElement.setAttribute("target", reactElement.props.target)

    for (const data in reactElement.props) {
        docElement.setAttribute(data, reactElement.props[data])
    }
    mainContainer.appendChild(docElement)
}

const CustomAttribute = {
    type: "a",
    props: {
        href: "https://google.com", 
        target: "_blank",
    },
    children: "Click me to open"
}

const mainContainer = document.querySelector("#root")

customRender(mainContainer, CustomAttribute)
