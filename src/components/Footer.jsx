import { Link } from 'react-router-dom';
import '../styles/Footer.css';
const Footer = () => {
	return (
		<div className="footer-container">
			<div className="footer-content">
				<section>
					<h3>🛍️ ShopSphere</h3>
					<p>Your one-stop destination for everyday shopping.</p>
					<p>Discover quality products at great prices.</p>
				</section>
				<section>
					<h3>Quick Links</h3>
					<ul>
						<li>
							<Link to="/">Home</Link>
						</li>
						<li>
							<Link to="/products">Products</Link>
						</li>
						<li>
							<Link to="/cart">Cart</Link>
						</li>
						<li>
							<Link to="/wishlist">Wishlist</Link>
						</li>
					</ul>
				</section>
				<section>
					<h3>Customer Support</h3>
					<ul>
						<li>Contact Us</li>
						<li>FAQs</li>
						<li>Shipping & Returns</li>
					</ul>
				</section>
			</div>
			<div className="footer-bottom">
				<p>© 2026 ShopSphere. All rights reserved.</p>
			</div>
		</div>
	);
};

export default Footer;
