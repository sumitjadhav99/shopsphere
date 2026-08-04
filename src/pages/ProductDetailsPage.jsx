import { useParams } from 'react-router-dom';
import products from '../data/products.js';

const ProductDetailsPage = () => {
	const { id } = useParams();
	const productId = Number(id);

	const product = products.find((product) => product.id === productId);

	if (!product) {
		return <h1>Product Not Found</h1>;
	}

	return (
		<div>
      <img src={product.image} alt={product.name} />
			<h2>{product.name}</h2>
			<p>{product.price}</p>
			<p>{product.rating}</p>
		</div>
	);
};

export default ProductDetailsPage;
