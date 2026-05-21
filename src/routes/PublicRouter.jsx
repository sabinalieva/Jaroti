//React Router
import {

    Route,
    Routes,
} from "react-router-dom";



//React
import {
    HomePage,
    CartPage,
    Register,
    ShopPage,
    ProductPage,
    WishlistPage,
    About
} from "@/pages";

// Layouts
import { MainLayout } from "@/components/layouts/MainLayout/MainLayout";



export const PublicRouter = () => {
    return (
        <>

        <Routes>
            <Route path="/" element={<MainLayout />} >
                <Route index element={<HomePage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/shop" element={<ShopPage />} />
                <Route path="/shop/:category" element={<ShopPage />} />
                <Route path="/register" element={<Register />} />
                <Route path="/wishlist" element={<WishlistPage />} />
                <Route path="/product/:id" element={<ProductPage />} />
                <Route path="/about" element = {<About />} />
            </Route>
        </Routes>
</>
    )
}
