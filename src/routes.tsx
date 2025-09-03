import { createBrowserRouter } from "react-router-dom"
import Layout from "./layout"
import About from "./reusable-components/About"
import Contact from "./reusable-components/Contact"
import Menu from "./reusable-components/mainPage"
import Cart from "./reusable-components/cart"

const router= createBrowserRouter([
        {
            path:"/",
            element:<Layout/>,
            children:[
                {index:true,element:<Menu />},
                {path:'about',element:<About />},
                {path:'contact',element:<Contact />},
                {path:'cart',element:<Cart />},
            ]
        },
        
    ])

export default router;
