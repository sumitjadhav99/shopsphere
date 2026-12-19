import '../styles/CartPage.css';
import { useNavigate } from 'react-router-dom';

const CartPage = ({ cart, increaseQuantity, decreaseQuantity }) => {
	const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
	
	const navigate = useNavigate()
	
	if (cart.length === 0) {
		return <h2 className="empty-cart">Your cart is empty</h2>;
	}


	return (
		<>
			{cart.map((product) => (
				<div
					className="cart-item"
					key={product.id}>
					<img
						className="cart-product-img"
						src={product.image}
						alt={product.name}
					/>
					<div className="cart-product-info">
						<h3>{product.name}</h3>
						<p className="product-price">₹{product.price}</p>
						<p>{product.quantity}</p>
						<button onClick={() => increaseQuantity(product.id)}>+</button>
						<button onClick={() => decreaseQuantity(product.id)}>-</button>
					</div>
				</div>
			))}
			<h2 className="cart-total">Total : ₹{total}</h2>
			<button onClick={() => navigate('/checkout')}>Proceed to Checkout</button>
		</>
	);
};

export default CartPage;
