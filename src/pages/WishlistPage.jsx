const WishlistPage = ({ wishlist, toggleWishlist }) => {
	return (
		<>
			{wishlist.length === 0 ? (
				<p>Your wishlist is empty.</p>
			) : (
				wishlist.map((product) => (
					<div key={product.id}>
						<p>{product.name}</p>
            <p>{product.price}</p>
            <img src={product.image} alt={product.name} />
            <button onClick={() =>toggleWishlist(product)}>Remove</button>
					</div>
				))
			)}
		</>
	);
};

export default WishlistPage;
