import { RouterProvider,createBrowserRouter } from 'react-router-dom';
import './App.css'
import MainLayout from './Layouts/MainLayout.jsx';
import AuthLayout from './Layouts/AuthLayout.jsx';
import RegisterPage from './Pages/RegisterPage.jsx';
import LoginPage from './Pages/LoginPage.jsx';
import FeedPage from './Pages/FeedPage.jsx';
import PostDetailsPage from './Pages/PostDetailsPage.jsx';
import ProfilePage from './Pages/ProfilePage.jsx';
import NotFoundPage from './Pages/NotFoundPage.jsx';
import ProtectedRoutes from './ProtectedRoutes/ProtectedRoutes.jsx';
import ProtectedAuthRoutes from './ProtectedRoutes/ProtectedAuthRoutes.jsx';
// import { Toaster } from "react-hot-toast";


function App() {
  
const router = createBrowserRouter([
  {
    path: "/",
    element: <AuthLayout></AuthLayout>,
    children: [
      {
        path: "register",
        element: (
          <ProtectedAuthRoutes>
            <RegisterPage></RegisterPage>
          </ProtectedAuthRoutes>
        ),
      },
      {
        path: "login",
        element: (
          <ProtectedAuthRoutes>
            <LoginPage></LoginPage>
          </ProtectedAuthRoutes>
        ),
      },
    ],
  },
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    children: [
      {
        index: true,
        element: (
          <ProtectedRoutes>
            <FeedPage></FeedPage>
          </ProtectedRoutes>
        ),
      },
      {
        path: "post-details/:id",
        element: (
          <ProtectedRoutes>
            <PostDetailsPage></PostDetailsPage>
          </ProtectedRoutes>
        ),
      },
      {
        path: "profile",
        element: (
          <ProtectedRoutes>
            <ProfilePage></ProfilePage>
          </ProtectedRoutes>
        ),
      },
      { path: "*", element: <NotFoundPage></NotFoundPage> },
    ],
  },
]);
  return (
    <>

      <RouterProvider router={router}></RouterProvider>
    </>
  );
}

export default App
