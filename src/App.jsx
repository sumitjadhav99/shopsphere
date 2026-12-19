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
import getProductById from './utils/getProductById';
import CheckoutPage from './pages/CheckoutPage.jsx';
import MyOrders from './pages/MyOrders.jsx'

function App() {
	const [cart, setCart] = useState([]);

	const fetchCart = async (userId) => {
		const { data, error } = await supabase
			.from('cart_items')
			.select('*')
			.eq('user_id', userId);

		if (error) {
			alert(error.message);
			return;
		}

		const cartProducts = data
			.map((item) => {
				const product = getProductById(item.product_id);

				if (!product) return null;

				return {
					...product,
					quantity: item.quantity,
				};
			})
			.filter(Boolean);

		return cartProducts;
	};

	const [wishlist, setWishlist] = useState([]);

	const fetchWishlist = async (userId) => {
		const { data, error } = await supabase
			.from('wishlist_items')
			.select('*')
			.eq('user_id', userId);

		if (error) {
			alert(error.message);
			return;
		}

		const wishListProducts = data
			.map((item) => {
				const product = getProductById(item.product_id);

				if (!product) return null;

				return {
					...product,
				};
			})
			.filter(Boolean);

		return wishListProducts;
	};

	const [user, setUser] = useState(null);

	const [isAuthLoading, setIsAuthLoading] = useState(true);

	const toggleWishlist = async (product) => {
		if (!user) {
			alert('Please log in to use your wishlist.');
			return;
		}

		const { data: existingItem, error } = await supabase
			.from('wishlist_items')
			.select('*')
			.eq('user_id', user.id)
			.eq('product_id', product.id)
			.maybeSingle();

		if (error) {
			alert(error.message);
			return;
		}

		const isAlreadyAdded = !!existingItem;

		if (isAlreadyAdded) {
			const { error } = await supabase
				.from('wishlist_items')
				.delete()
				.eq('id', existingItem.id);

			if (error) {
				alert(error.message);
				return;
			}
		} else {
			const { error } = await supabase.from('wishlist_items').insert({
				user_id: user.id,
				product_id: product.id,
			});

			if (error) {
				alert(error.message);
				return;
			}
		}

		fetchWishlist(user.id);

		const updatedWishlist = await fetchWishlist(user.id);

		if (updatedWishlist !== null) {
			setWishlist(updatedWishlist);
		}
	};

	const addToCart = async (product) => {
		if (!user) {
			alert('Please log in to add products to your cart.');
			return;
		}

		const { data: existingItem, error: fetchError } = await supabase
			.from('cart_items')
			.select('*')
			.eq('user_id', user.id)
			.eq('product_id', product.id)
			.maybeSingle();

		if (fetchError) {
			alert(fetchError.message);
			return;
		}

		// If product already exists, increase its quantity
		if (existingItem) {
			if (existingItem.quantity >= product.stock) {
				alert('Maximum available stock reached');
				return;
			}

			const { error } = await supabase
				.from('cart_items')
				.update({
					quantity: existingItem.quantity + 1,
				})
				.eq('id', existingItem.id);

			if (error) {
				alert(error.message);
				return;
			}
		} else {
			// If product doesn't exist, insert a new record
			if (product.stock < 1) {
				alert('This product is out of stock.');
				return;
			}

			const { error } = await supabase.from('cart_items').insert({
				user_id: user.id,
				product_id: product.id,
				quantity: 1,
			});

			if (error) {
				alert(error.message);
				return;
			}
		}

		// Fetch updated cart from Supabase
		const updatedCart = await fetchCart(user.id);
		setCart(updatedCart);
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

	const clearCart = async () => {
		const { error } = await supabase
			.from('cart_items')
			.delete()
			.eq('user_id', user.id)
		
		if (error) {
			alert(error.message);
			return false;
		}

		setCart([]);
		return true;
	}

	const cartCount = cart.reduce((total, item) => {
		return total + item.quantity;
	}, 0);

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
				if (event === 'SIGNED_OUT') {
					setCart([]);
					setWishlist([]);
				}

				setUser(session?.user ?? null);
				setIsAuthLoading(false);
			},
		);

		return () => {
			authListener.subscription.unsubscribe();
		};
	}, []);

	useEffect(() => {
		if (isAuthLoading || !user) {
			return;
		}

		let ignore = false;

		const loadCart = async () => {
			const cartProducts = await fetchCart(user.id);

			if (!ignore) {
				setCart(cartProducts);
			}
		};

		loadCart();

		return () => {
			ignore = true;
		};
	}, [user, isAuthLoading]);

	useEffect(() => {
		if (isAuthLoading || !user) {
			return;
		}

		let ignore = false;

		const loadWishlist = async () => {
			const wishlistProducts = await fetchWishlist(user.id);

			if (!ignore && wishlistProducts !== null) {
				setWishlist(wishlistProducts);
			}
		};
		loadWishlist();

		return () => {
			ignore = true;
		};
	}, [user, isAuthLoading]);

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
							path="/checkout"
							element={
								<ProtectedRoute
									user={user}
									isAuthLoading={isAuthLoading}>
									<CheckoutPage cart={cart} user={user} clearCart={clearCart} />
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
						<Route
							path="/my-orders"
							element={
								<ProtectedRoute
									user={user}
									isAuthLoading={isAuthLoading}>
									<MyOrders
										user={user}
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
