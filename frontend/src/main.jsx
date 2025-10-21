import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {createBrowserRouter,RouterProvider,Navigate} from "react-router-dom";
import RootLayout from './components/RootLayout.jsx';
import Home from './components/common/Home.jsx';  
// import Header from './components/common/Header.jsx';
// import Footer from './components/common/Footer.jsx';
import Signin from './components/common/Signin.jsx';
import Signup from './components/common/Signup.jsx';
import Notes from './components/user/Notes.jsx';
import NotesById from './components/user/NotesById.jsx';
import PostNotes from './components/user/PostNotes.jsx';
import UserProfile from './components/user/UserProfile.jsx';
import UserContext from './contexts/userContext.jsx';


const browserRouterObj = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        path:"",
        element:<Home />
      },
      {
        path:"signin",
        element:<Signin />
      },
      {
        path:"signup",
        element:<Signup />
      },
      {
        path:"user/:email",
        element:<UserProfile />,
        children:[
          {
            path:"notes",
            element:<Notes />,
          },
          {
            path:":notesid",
            element:<NotesById />
          },
          {
            path:"note",
            element:<PostNotes />
          },
          {
            path:"",
            element:<Navigate to="notes"/>
          }
        ]
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserContext>
      <RouterProvider router={browserRouterObj} />
    </UserContext>
  </StrictMode>,
)
