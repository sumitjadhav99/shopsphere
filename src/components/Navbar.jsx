import { Link } from 'react-router-dom';
import '../styles/Navbar.css';
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase.js';

const Navbar = ({ cartCount, user }) => {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	const handleLogout = async () => {
		const { error } = await supabase.auth.signOut();

		if (error) {
			alert(error.message);
		}
	}
	useEffect(() => {
		const handleResize = () => {
			if (window.innerWidth > 768) {
				setIsMenuOpen(false);
			}
		};

		window.addEventListener('resize', handleResize);

		return () => window.removeEventListener('resize', handleResize);
	}, []);

	return (
		<nav className="navbar">
			<Link
				to="/"
				className="navbar-logo nav-link">
				🛍️ ShopSphere
			</Link>

			<button
				className="hamburger"
				type="button"
				onClick={() => setIsMenuOpen(!isMenuOpen)}>
				☰
			</button>

			<div className={`nav-menu ${isMenuOpen ? 'open' : ''}`}>
				<div>
					<ul className="nav-links">
						<li>
							<Link
								to="/"
								className="nav-link">
								Home
							</Link>
						</li>
						<li>
							<Link
								to="/products"
								className="nav-link">
								Products
							</Link>
						</li>
						<li>
							<Link
								to="/cart"
								className="nav-link">
								Cart ({cartCount})
							</Link>
						</li>
						<li>
							<Link
								to="/wishlist"
								className="nav-link">
								Wishlist
							</Link>
						</li>
						{user && (
							<li>
								<Link to='/my-orders' className='nav-link'>My Orders</Link>
							</li>
						)}
					</ul>
				</div>

				<div>
					<ul className="auth-links">
						{user ? (
							<>
								<li>
									<span className="nav-link">{user.email}</span>
								</li>
								<li>
									<button
										className="nav-link"
										type="button" onClick={handleLogout}>
										Logout
									</button>
								</li>
							</>
						) : (
							<>
								<li>
									<Link
										to="/login"
										className="nav-link">
										Login
									</Link>
								</li>
								<li>
									<Link
										to="/register"
										className="nav-link">
										Register
									</Link>
								</li>
							</>
						)}
					</ul>
				</div>
			</div>
		</nav>
	);
};

export default Navbar;
