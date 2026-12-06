import "../styles/WishlistPage.css"

const WishlistPage = ({ wishlist, toggleWishlist }) => {
	return (
		<>
			{wishlist.length === 0 ? (
				<p className="empty-wishlist">Your wishlist is empty.</p>
			) : (
				wishlist.map((product) => (
					<div className="wishlist-item" key={product.id}>
						<img
							className="wishlist-product-img"
							src={product.image}
							alt={product.name}
						/>
						<p>{product.name}</p>
						<p>₹{product.price}</p>
						<button onClick={() => toggleWishlist(product)}>Remove</button>
					</div>
				))
			)}
		</>
	);
};

export default WishlistPage;
