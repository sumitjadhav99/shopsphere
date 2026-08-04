import '../styles/ProductCard.css';
import { Link } from 'react-router-dom';
const ProductCard = ({ product }) => {
	return (
		<div className="product-card">
			<img
				className="product-img"
				src={product.image}
				alt={product.name}
			/>
			<h3 className="product-name">{product.name}</h3>
			<p className="product-price">{product.price}</p>
			<p className="product-rating">{product.rating}</p>
			<Link to={`/product/${product.id}`}>View Details</Link>
		</div>
	);
};

export default ProductCard;
