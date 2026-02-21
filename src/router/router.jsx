import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Users from "../Users";

const router =createBrowserRouter([
    {
        path:'/',
        element:<App></App>

    },
    {
        path:'/user',
        element:<Users></Users>
    }
])

export default router