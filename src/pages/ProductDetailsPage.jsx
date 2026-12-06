import { useParams } from 'react-router-dom';
import products from '../data/products.js';

const ProductDetailsPage = ({ addToCart, toggleWishlist }) => {
	const { id } = useParams();
	const productId = Number(id);

	const product = products.find((product) => product.id === productId);

	if (!product) {
		return <h1>Product Not Found</h1>;
	}

	return (
		<div>
			<img
				src={product.image}
				alt={product.name}
			/>
			<h2>{product.name}</h2>
			<p>{product.price}</p>
			<p>{product.rating}</p>
			<button onClick={() => toggleWishlist(product)}>Add to Wishlist</button>
			<button
				disabled={product.stock === 0}
				onClick={() => addToCart(product)}>
				Add to Cart
			</button>
		</div>
	);
};

export default ProductDetailsPage;
