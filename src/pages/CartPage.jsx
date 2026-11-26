const CartPage = ({ cart, increaseQuantity, decreaseQuantity }) => {
	const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

	if (cart.length === 0) {
		return <h2>Your cart is empty</h2>;
	}

	return (
		<>
			{cart.map((product) => (
				<div key={product.id}>
					<img
						src={product.image}
						alt={product.name}
					/>
					<h3>{product.name}</h3>
					<p className="product-price">{product.price}</p>
					<p>{product.quantity}</p>
					<button onClick={() => increaseQuantity(product.id)}>+</button>
					<button onClick={() => decreaseQuantity(product.id)}>-</button>
				</div>
			))}
			<h2>Total : {total}</h2>
		</>
	);
};

export default CartPage;
