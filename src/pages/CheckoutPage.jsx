import { useState } from 'react';
import { supabase } from '../lib/supabase';

const CheckoutPage = ({ cart, user, clearCart }) => {
	const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

	const [fullName, setFullName] = useState('');
	const [phoneNumber, setPhoneNumber] = useState('');
	const [deliveryAddress, setDeliveryAddress] = useState('');
	const [paymentMethod, setPaymentMethod] = useState('cod');

	const handleSubmit = async (e) => {
		e.preventDefault();

		if (cart.length === 0) {
			alert("Your cart is empty");
			return;
		}

		if (!fullName || !phoneNumber || !deliveryAddress) {
			alert('Please fill in all delivery details');
			return;
		}

		if (phoneNumber.length !== 10) {
			alert('Please enter a valid 10-digit phone number');
			return;
		}

		const orderData = {
			user_id: user.id,
			full_name: fullName,
			phone_number: phoneNumber,
			delivery_address: deliveryAddress,
			total: total,
			payment_method: paymentMethod,
		};

		const { data, error } = await supabase
			.from('orders')
			.insert(orderData)
			.select()
			.single();

		if (error) {
			alert(error.message);
			return;
		}

		const orderItems = cart.map((item) => {
			return {
				order_id: data.id,
				product_id: item.id,
				product_name: item.name,
				price: item.price,
				quantity: item.quantity,
			};
		});

		const { error: itemsError } = await supabase
			.from('order_items')
			.insert(orderItems);

		if (itemsError) {
			alert(itemsError.message);
			return;
		}

		const cartCleared = await clearCart();

		if (!cartCleared) {
			return;
		}

		alert("Order placed successfully!")
	};

	return (
		<>
			<h2>Order Summary</h2>
			{cart.map((product) => (
				<div key={product.id}>
					<p>Product name : {product.name}</p>
					<p>Quantity : {product.quantity}</p>
					<p>Price : ₹{product.price}</p>
					<p>Subtotal : ₹{product.price * product.quantity}</p>
				</div>
			))}
			<h2>Order Total: ₹{total}</h2>

			<h2>Delivery Address</h2>
			<form onSubmit={handleSubmit}>
				<label htmlFor="fullName">Full Name: </label>
				<input
					id="fullName"
					type="text"
					placeholder="Enter your full name"
					value={fullName}
					onChange={(e) => setFullName(e.target.value)}
				/>
				<label htmlFor="phone_number">Phone Number</label>
				<input
					id="phone_number"
					type="tel"
					placeholder="Enter your phone number"
					value={phoneNumber}
					onChange={(e) => setPhoneNumber(e.target.value)}
				/>
				<label htmlFor="delivery_address">Delivery Address</label>
				<textarea
					id="delivery_address"
					placeholder="Enter your complete delivery address"
					value={deliveryAddress}
					onChange={(e) => setDeliveryAddress(e.target.value)}></textarea>

				<h2>Payment Method</h2>
				<input
					type="radio"
					name="paymentMethod"
					value="cod"
					id="paymentMethod"
					checked={paymentMethod === 'cod'}
					onChange={(e) => setPaymentMethod(e.target.value)}
				/>
				<label htmlFor="paymentMethod">Cash on Delivery</label>

				<button>Place Order</button>
			</form>
		</>
	);
};

export default CheckoutPage;
