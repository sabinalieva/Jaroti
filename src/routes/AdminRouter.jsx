//React Router
import {
    Route,
    Routes,
} from "react-router";


// Components
import { AdminLayout } from "@/components/layouts/AdminLayout/AdminLayout";
import { ProtectedRoute } from "@/components/ProtectedRoute";

//Pages
import {LoginPage,
     AdminProductsPage
} from "@/pages/Admin/Products/components";
export const AdminRouter = () => {
    return (

        <Routes>
             <Route path="/login" element={<LoginPage />} />
            <Route element={<ProtectedRoute />}>
                <Route path="/" element={<AdminLayout />}>
                    <Route index element={<AdminProductsPage />} />
                </Route>
            </Route>
        </Routes>

    );
}