import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import WishlistPage from "./pages/WishlistPage";

import { WishlistProvider } from "./context/WishlistContext";

import "./styles/App.css";

function App() {
  return (
    <WishlistProvider>

      <BrowserRouter basename="/Swym-Wishlist">

        <Navbar />

        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/wishlist"
            element={<WishlistPage />}
          />

        </Routes>

      </BrowserRouter>

    </WishlistProvider>
  );
}

export default App;