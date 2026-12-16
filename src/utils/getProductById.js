import products from "../data/products";

const getProductById = (productId) => {
    return products.find(
        (product) => product.id === productId
    );
};

export default getProductById;