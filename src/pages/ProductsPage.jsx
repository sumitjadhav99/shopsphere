import ProductCard from '../components/ProductCard';
import products from '../data/products';
const ProductsPage = () => {
	return (
		<div>
			{products.map((product) => (
				<ProductCard
					key={product.id}
					product={product}
				/>
			))}
		</div>
	);
};

export default ProductsPage;
