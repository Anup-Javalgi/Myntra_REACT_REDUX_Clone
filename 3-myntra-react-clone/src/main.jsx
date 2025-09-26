import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './routes/App.jsx'
import {createBrowserRouter, RouterProvider} from "react-router-dom"
import Bag from './routes/bag.jsx'
import Home from './routes/Home.jsx'
import { Provider } from 'react-redux'
import myntraStore from './store/index.js'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'

const router = createBrowserRouter([
  {
    path:"/",
    element:<App/>,
    children:[
      {path:'/', element:<Home/>},
      {path:'/bag', element:<Bag/>}
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <>
    <Provider store={myntraStore}>
    <RouterProvider router={router}/>
    </Provider>
  </>,
)
