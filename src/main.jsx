import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Expensecontainer from './Component/Expensecontainer.jsx'
import Expenseitem from './Component/Expenseitem.jsx'
// import Form from './Form .jsx'

createRoot(document.getElementById('root')).render(
  <>
  <App/>
  {/* <Form/> */}
  {/* <Expensecontainer/>
  <History/>
  <Expenseitem/> */}

  </>
  
)
