import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {  createBrowserRouter } from 'react-router-dom'
import store from './store/store'
import { Provider } from 'react-redux'
import AuthLayout from './components/AuthLayout.jsx'
import {Login,Signup,Home} from "../src/components/index.js"
import Chatpage from './pages/Chatpage.jsx'
import { RouterProvider } from 'react-router-dom'

const router = createBrowserRouter([
    {
      path:"/",
      element:<App/>,
      children:[
        {
        path : "/",
        element : <AuthLayout authentication={false}><Home /></AuthLayout>
        },
        {
            path : "/login",
            element : <AuthLayout authentication={false}>
                        <Login />
                      </AuthLayout>
        },
        {
            path : "/signup",
            element : <AuthLayout authentication={false}>
                        <Signup/>
                      </AuthLayout>
        },
        {
            path : "/getAllusers",
            element : <AuthLayout authentication={true}>
                        <Chatpage/>
                      </AuthLayout>
        }
      ]
    }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
              <RouterProvider router={router} />
    </Provider>
    
  </StrictMode>,
)
