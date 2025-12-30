import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App, { AppComponent } from './App.tsx'

createRoot(document.getElementById('root')!).render(
  // component
  <StrictMode>
    {/* component name is the tag */}
    {/* 
      const html = App();
    */}
    <App />
    <App />
    <App />
    {/* 
      const instance = new AppComponent()
      const html = instance.render()
    */}
    <AppComponent />
  </StrictMode>,
)
