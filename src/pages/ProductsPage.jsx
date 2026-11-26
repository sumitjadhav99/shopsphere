import ProductCard from '../components/ProductCard';
import products from '../data/products';
import '../styles/ProductCard.css';
const ProductsPage = ({ addToCart, toggleWishlist }) => {
	return (
		<div className="products">
			{products.map((product) => (
				<ProductCard
					key={product.id}
					product={product}
					addToCart={addToCart}
					toggleWishlist={toggleWishlist}
				/>
			))}
		</div>
	);
};

export default ProductsPage;
