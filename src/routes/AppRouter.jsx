//React Router
import {
    Route,
    Routes,
    BrowserRouter,
} from "react-router";

//Routers
import { AdminRouter } from "./AdminRouter";
import { PublicRouter } from "./PublicRouter";


import ScrollToTop from "@/components/ScrollToTop";

import {API_URL} from "@/constants";



export const AppRouter = () => {

console.log(API_URL);

    return (
        <BrowserRouter>
        <ScrollToTop />
            <Routes>
                <Route path="/*" element={<PublicRouter />} />
                <Route path="/admin/*" element={<AdminRouter />} />
            </Routes>
        </BrowserRouter>
    );
}