import { createBrowserRouter } from "react-router-dom";
import Portfolio from "./pages/Portfolio/Portfolio";
import Blog from "./pages/Blog/Blog";
import RootLayout from "./components/Layout/RootLayout";


export const router = createBrowserRouter([
  {
    path:"/",
    element: <RootLayout/>,
    children:[
      {
        index: true,
        Component: Portfolio
      },
      {
        path: "blog",
        Component: Blog
      }
    ]
  }
]); 