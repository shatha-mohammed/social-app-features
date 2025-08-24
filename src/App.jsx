import { createBrowserRouter, RouterProvider } from "react-router-dom"
import "./App.css"
import RegisterPage from './pages/RegisterPage'
import LoginPage from './pages/LoginPage'
import FeedPage from './pages/FeedPage'
import PostDetailsPage from './pages/PostDetailsPage'
import NotFoundPage from './pages/NotFoundPage'
import ProfilePage from './pages/ProfilePage'
import MainLayout from './Layout/MainLayout'
import AuthLayout from './Layout/AuthLayout'
import React from 'react'
import ProtectedRoute from "./protectedRoute/ProtectedRoute"
import ProtectedAuthRoute from "./protectedAuthRoute/ProtectedAuthRoute"
import { Toaster } from "react-hot-toast";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();


const router = createBrowserRouter([
  {
    path: '/', element: <AuthLayout />, children: [
      { path: 'login', element: <ProtectedAuthRoute><LoginPage /></ProtectedAuthRoute> },
      { path: 'register', element: <ProtectedAuthRoute><RegisterPage /></ProtectedAuthRoute> }
    ]
  },
  {
    path: '/', element: <MainLayout />, children: [
      { index: true, element: <ProtectedRoute><FeedPage /></ProtectedRoute> },
      { path: 'post-details/:id', element: <ProtectedRoute><PostDetailsPage /></ProtectedRoute> },
      { path: 'profile', element: <ProfilePage /> },
      { path: '*', element: <NotFoundPage /> }
    ]
  }
]);

export default function App() {
  return (
    <>
    
     <QueryClientProvider client={queryClient}>  <RouterProvider router={router} /></QueryClientProvider>
     
      <Toaster position="top-right" />
    </>
  )
}
