import '../styles/ProductCard.css';
import { Link } from 'react-router-dom';
const ProductCard = ({ product, addToCart, toggleWishlist }) => {
	return (
		<div className="product-card">
			<img
				className="product-img"
				src={product.image}
				alt={product.name}
			/>
			<h3 className="product-name">{product.name}</h3>
			<p className="product-price">₹{product.price}</p>
			<p className="product-rating">⭐{product.rating}</p>
			{product.stock === 0 ? (<p className="out-of-stock">Out of Stock</p>) : (<p className="in-stock">In stock: {product.stock} units</p>)}
			<div className="product-actions"><Link className="product-details-link" to={`/product/${product.id}`}>View Details</Link>
			<button disabled={product.stock === 0} className="product-button" onClick={() => addToCart(product)}>Add to Cart</button>
			<button className="product-button" onClick={() => toggleWishlist(product)}>Add to Wishlist</button></div>
			
		</div>
	);
};

export default ProductCard;
