import React from 'react';

import { createBrowserRouter } from "react-router";
import Root from '../pages/Root/Root';
import ErrorPage from '../pages/ErrorPage/ErrorPage';
import Home from '../pages/Home/Home';
import Apps from '../pages/Apps/Apps'; 
import Wishlist from '../pages/Wishlist';
import AppDetails from '../pages/AppDetails';
// import { RouterProvider } from "react-router/dom";


const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage/> ,
    hydrateFallbackElement: <p>Loading...</p>,
    children: [
        {
            index: true,
            Component: Home,
            // loader: () => fetch('./appData.json')
      
        },
        {
          path: '/apps',
          element: <Apps/>,
        },
        {
          path: '/wishlist',
          element: <Wishlist/>,

        },
        {
          path: '/app/:id',
          element: <AppDetails/>,
        }
    ],
  },
  
]);

export default router