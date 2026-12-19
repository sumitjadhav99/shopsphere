import { Link } from 'react-router-dom';
import '../styles/HomePage.css';
import products from '../data/products.js';
import ProductCard from '../components/ProductCard';

const HomePage = () => {
	return (
		<>
			<div className="hero-section">
				<h1>Everything You Need, All in One Place.</h1>
				<p>
					Discover quality electronics and everyday tech essentials at great
					prices. Find your favourites, shop with ease, and enjoy a seamless
					shopping experience with ShopSphere.
				</p>

				<Link
					to="/products"
					className="shop-now-btn">
					Shop Now
				</Link>
			</div>

			<section className="featured-section">
				<h2>Featured Products</h2>

				<div className="featured-products-grid">
					{products.slice(0, 4).map((product) => <ProductCard product={product} key={product.id}/>)}
				</div>
			</section>
		</>
	);
};

export default HomePage;
