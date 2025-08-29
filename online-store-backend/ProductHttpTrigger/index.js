const products = [
  { id: "1", name: "Product A", price: 10 },
  { id: "2", name: "Product B", price: 20 },
  { id: "3", name: "Product C", price: 30 }
];

module.exports = async function (context, req) {
  if (req.method === "GET") {
    const id = req.query.id || (req.params && req.params.id);
    if (id) {
      const product = products.find(p => p.id === id);
      context.res = {
        status: product ? 200 : 404,
        body: product || { error: "Product not found" }
      };
    } else {
      context.res = {
        body: products
      };
    }
  } else if (req.method === "POST") {
    const newProduct = req.body;
    if (newProduct && newProduct.id && newProduct.name && typeof newProduct.price === "number") {
      products.push(newProduct);
      context.res = {
        status: 201,
        body: newProduct
      };
    } else {
      context.res = {
        status: 400,
        body: { error: "Invalid product data" }
      };
    }
  } else {
    context.res = {
      status: 405,
      body: { error: "Method not allowed" }
    };
  }
};
