import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import React from 'react'


const userName="Nixon Louis"
const ReactElement = React.createElement(
  "a",
  {
    href:"https://google.com",
    target:"_blank"
  },
  "This is my custom react element ",
  userName,
)

createRoot(document.getElementById('root')).render(
    ReactElement
)
