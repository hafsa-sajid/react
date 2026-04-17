import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// import State from './hooks/Count.jsx'
// import Count from './hooks/Count.jsx'
import ToggleSwitch from './project/ToggleSwitch/ToggleSwitch.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
  {/* <Count /> */}
  <ToggleSwitch/>
  </StrictMode>
)
