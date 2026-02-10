import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
// This points to the styles folder we created in Phase 2
import './styles/index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
)