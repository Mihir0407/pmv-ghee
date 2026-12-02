
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { CartProvider } from "./context/CartContext.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { useAuth } from "./context/useAuth";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import PageTransition from "./components/PageTransition";

import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Account from "./pages/Account";
import Checkout from "./pages/Checkout";

import AdminRoutes from "./admin/AdminRoutes";

function ProtectedAccount() {
  const { isAuthenticated } = useAuth();

  return isAuthenticated ? (
    <Account />
  ) : (
    <Navigate to="/login" replace />
  );
}
function ProtectedCheckout() {
  const { isAuthenticated } = useAuth();

  return isAuthenticated ? (
    <Checkout />
  ) : (
    <Navigate to="/cart" replace />
  );
}

function CustomerLayout() {
  return (
    <>
      <PageTransition />
      <Navbar />
      <CartDrawer />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/account" element={<ProtectedAccount />} />
        <Route path="/checkout" element={<ProtectedCheckout />} />
      </Routes>

      <Footer />
    </>
  );
}

function App() {
  return (
    <CartProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/admin/*" element={<AdminRoutes />} />
            <Route path="*" element={<CustomerLayout />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </CartProvider>
  );
}

export default App;
