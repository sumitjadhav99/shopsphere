import { Link } from 'react-router-dom';
import '../styles/Navbar.css';
import { useState, useEffect } from 'react';


const Navbar = ({ cartCount }) => {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	useEffect(() => {
		const handleResize = () => {
			if (window.innerWidth > 480) {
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
					</ul>
				</div>

				<div>
					<ul className="auth-links">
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
					</ul>
				</div>
			</div>
		</nav>
	);
};

export default Navbar;
