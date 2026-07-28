

const ProductCard = ({ product }) => {
	return (
		<div>
			<img src={product.image} />
			<p>{product.name}</p>
			<p>{product.price}</p>
			<p>{product.rating}</p>
		</div>
	);
};

export default ProductCard;
