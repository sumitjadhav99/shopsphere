import getProductById from '../utils/getProductById';
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import '../styles/MyOrders.css';

const MyOrders = ({ user }) => {
	const [orders, setOrders] = useState([]);

	const [orderItems, setOrderItems] = useState([]);

	useEffect(() => {
		const fetchOrders = async () => {
			const { data, error } = await supabase
				.from('orders')
				.select()
				.eq('user_id', user.id);

			if (error) {
				alert(error.message);
				return;
			}

			setOrders(data);

			const orderIds = data.map((order) => order.id);

			const { data: itemsData, error: itemsError } = await supabase
				.from('order_items')
				.select('*')
				.in('order_id', orderIds);

			if (itemsError) {
				alert(itemsError.message);
				return;
			}

			setOrderItems(itemsData);
		};

		fetchOrders();
	}, [user]);

	return (
		<>
			<h2>My Orders</h2>
			{orders.length === 0 ? (
				<h2>No orders found</h2>
			) : (
				orders.map((order) => (
					<div
						key={order.id}
						className="order-card">
						<p>Order ID:#{order.id.slice(0, 8)}</p>
						<p>Total: {order.total}</p>
						<p>Status: {order.status}</p>
						<p>Date: {new Date(order.created_at).toLocaleDateString()}</p>

						{orderItems
							.filter((item) => item.order_id === order.id)
							.map((item) => {
								const product = getProductById(item.product_id);

								if (!product) return null;

								return (
									<div
										key={item.id}
										className="order-item">
										<img
											src={product.image}
											alt={product.name}
										/>
										<div className="order-item-details">
											<p>{item.product_name}</p>
											<p>Price: ₹{item.price}</p>
											<p>Quantity: {item.quantity}</p>
										</div>
									</div>
								);
							})}
					</div>
				))
			)}
		</>
	);
};

export default MyOrders;
