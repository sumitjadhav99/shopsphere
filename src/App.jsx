import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CartPage from './pages/CartPage';
import WishlistPage from './pages/WishlistPage';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import { useState, useEffect } from 'react';
import { supabase } from './lib/supabase.js';
import ProtectedRoute from './components/ProtectedRoute.jsx';

function App() {
	const getInitialCart = () => {
		const savedCart = localStorage.getItem('cart');

		if (savedCart) {
			return JSON.parse(savedCart);
		}

		return [];
	};

	const [cart, setCart] = useState(getInitialCart);

	const getInitialWishlist = () => {
		const savedWishlist = localStorage.getItem('wishlist');

		if (savedWishlist) {
			return JSON.parse(savedWishlist);
		}

		return [];
	};

	const [wishlist, setWishlist] = useState(getInitialWishlist);

	const [user, setUser] = useState(null);

	const [isAuthLoading, setIsAuthLoading] = useState(true);

	const toggleWishlist = (product) => {
		if (!user) {
			alert('Please log in to use your wishlist.');
			return;
		}
		
		const isAlreadyAdded = wishlist.some((item) => item.id === product.id);

		if (isAlreadyAdded) {
			const updatedWishlist = wishlist.filter((item) => item.id !== product.id);

			setWishlist(updatedWishlist);
		} else {
			setWishlist([...wishlist, product]);
		}
	};

	const addToCart = (product) => {
		if (!user) {
			alert('Please log in to add products to your cart.');
			return;
		}

		const alreadyCart = cart.some((item) => item.id === product.id);

		if (alreadyCart) {
			const updatedCart = cart.map((item) => {
				if (item.id === product.id) {
					if (item.quantity >= product.stock) {
						alert('Maximum available stock reached');
						return item;
					}

					return {
						...item,
						quantity: item.quantity + 1,
					};
				}

				return item;
			});

			setCart(updatedCart);
			return;
		}

		const newItem = {
			...product,
			quantity: 1,
		};
		setCart([...cart, newItem]);
	};

	const increaseQuantity = (productId) => {
		const updatedCart = cart.map((item) => {
			if (item.id === productId) {
				if (item.quantity >= item.stock) {
					alert(
						`Sorry! Only ${item.stock} units of this product are available.`,
					);
					return item;
				}

				return {
					...item,
					quantity: item.quantity + 1,
				};
			}

			return item;
		});

		setCart(updatedCart);
	};

	const decreaseQuantity = (productId) => {
		const item = cart.find((item) => item.id === productId);

		if (item.quantity === 1) {
			const updatedCart = cart.filter((item) => item.id !== productId);
			setCart(updatedCart);
			return;
		}

		const updatedCart = cart.map((item) => {
			if (item.id === productId) {
				return {
					...item,
					quantity: item.quantity - 1,
				};
			}
			return item;
		});

		setCart(updatedCart);
	};

	useEffect(() => {
		localStorage.setItem('cart', JSON.stringify(cart));
	}, [cart]);

	const cartCount = cart.reduce((total, item) => {
		return total + item.quantity;
	}, 0);

	useEffect(() => {
		localStorage.setItem('wishlist', JSON.stringify(wishlist));
	}, [wishlist]);

	useEffect(() => {
		const checkSession = async () => {
			const { data, error } = await supabase.auth.getSession();

			if (error) {
				alert(error.message);
				setIsAuthLoading(false);
				return;
			}

			setUser(data.session?.user ?? null);
		};

		checkSession();

		const { data: authListener } = supabase.auth.onAuthStateChange(
			(event, session) => {
				setUser(session?.user ?? null);
				setIsAuthLoading(false);
			},
		);

		return () => {
			authListener.subscription.unsubscribe();
		};
	}, []);

	return (
		<div className="app-layout">
			<BrowserRouter>
				<Navbar
					cartCount={cartCount}
					user={user}
				/>
				<main className="app-main">
					<Routes>
						<Route
							path="/"
							element={<HomePage />}
						/>
						<Route
							path="/products"
							element={
								<ProductsPage
									addToCart={addToCart}
									toggleWishlist={toggleWishlist}
								/>
							}
						/>
						<Route
							path="/product/:id"
							element={
								<ProductDetailsPage
									addToCart={addToCart}
									toggleWishlist={toggleWishlist}
								/>
							}
						/>
						<Route
							path="/login"
							element={<LoginPage />}
						/>
						<Route
							path="/register"
							element={<RegisterPage />}
						/>
						<Route
							path="/cart"
							element={
								<ProtectedRoute
									user={user}
									isAuthLoading={isAuthLoading}>
									<CartPage
										cart={cart}
										increaseQuantity={increaseQuantity}
										decreaseQuantity={decreaseQuantity}
									/>
								</ProtectedRoute>
							}
						/>
						<Route
							path="/wishlist"
							element={
								<ProtectedRoute
									user={user}
									isAuthLoading={isAuthLoading}>
									<WishlistPage
										wishlist={wishlist}
										toggleWishlist={toggleWishlist}
									/>
								</ProtectedRoute>
							}
						/>
					</Routes>
				</main>
				<Footer />
			</BrowserRouter>
		</div>
	);
}

export default App;
