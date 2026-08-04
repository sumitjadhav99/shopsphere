import ProductCard from '../components/ProductCard';
import products from '../data/products';
import "../styles/ProductCard.css";
const ProductsPage = () => {
	return (
		<div className='products'>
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
