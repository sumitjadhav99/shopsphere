import { useParams } from 'react-router-dom';
import products from '../data/products.js';
import '../styles/ProductDetailsPage.css';

const ProductDetailsPage = ({ addToCart, toggleWishlist }) => {
	const { id } = useParams();
	const productId = Number(id);

	const product = products.find((product) => product.id === productId);

	if (!product) {
		return <h1>Product Not Found</h1>;
	}

	return (
		<div className="product-details-container">
			<img
				className="product-details-image"
				src={product.image}
				alt={product.name}
			/>
			<div className="product-details-info">
				<h2>{product.name}</h2>
				<p>{product.price}</p>
				{product.stock === 0 ? <p>Out of Stock</p> : <p>In stock: {product.stock} units</p>}
				<p>{product.rating}</p>
				<button onClick={() => toggleWishlist(product)}>Add to Wishlist</button>
				<button
					disabled={product.stock === 0}
					onClick={() => addToCart(product)}>
					Add to Cart
				</button>
			</div>
		</div>
	);
};

export default ProductDetailsPage;
