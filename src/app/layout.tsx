import "../styles/index.css";
import Navbar from "../components/shared/Navbar";
import Footer from "../components/shared/Footer";
import { config } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';
import { Exo } from "next/font/google";
import Providers from "../providers/providers";
import { verifyToken } from "../features/auth/server/auth.action";
import { getLoggedUserCart } from "../features/cart/server/cart.action";
import { CartState, initialState } from "../features/cart/store/cart.slice";
import { getWishlistItems } from "../features/wishlist/server/wishlist.action";
import { WishlistState } from "../features/wishlist/store/wishlist.slice";

config.autoAddCss = false;

const exo = Exo({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700', '800', '900'],
    variable: '--font-exo'
});

export default async function RootLayout({ children }: { children: React.ReactNode }) {
    const authValue = await verifyToken();
    // دي الستات 
    let cartState: CartState = { ...initialState };
    let defaultCartState = cartState

    let wishlistState: WishlistState = {
        products: [],
        numberOfWishlistItems: 0
    };

    if (authValue.isAuthenticated) {
        try {
            const cartResponse = await getLoggedUserCart();
            if (cartResponse && cartResponse.data) {
                cartState = {
                    numOfCartItems: cartResponse.numOfCartItems,
                    cartId: cartResponse.cartId,
                    products: cartResponse.data.products,
                    totalCartPrice: cartResponse.data.totalCartPrice,
                    isLoading: false,
                    error: null
                };
            }
        }
        catch (error) {
            cartState = defaultCartState;
        }

        try {
            const wishlistResponse = await getWishlistItems();
            if (wishlistResponse && wishlistResponse.data) {
                wishlistState = {
                    products: wishlistResponse.data,
                    numberOfWishlistItems: wishlistResponse.count || wishlistResponse.data.length
                };
            }
        } catch (error) {
            // handle error if needed
        }
    }

    return (
        <html lang="en">
            <body className={`${exo.className} font-medium`}>
                <Providers preloadedState={{ auth: authValue, cart: cartState, wishlist: wishlistState }}>
                    <Navbar />
                    {children}
                    <Footer />
                </Providers>
            </body>
        </html>
    );
}
