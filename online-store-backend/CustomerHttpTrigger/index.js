const customers = [
  { id: "1", name: "John Doe", email: "john@example.com" },
  { id: "2", name: "Jane Smith", email: "jane@example.com" }
];

module.exports = async function (context, req) {
  if (req.method === "GET") {
    const id = req.query.id || (req.params && req.params.id);
    if (id) {
      const customer = customers.find(c => c.id === id);
      context.res = {
        status: customer ? 200 : 404,
        body: customer || { error: "Customer not found" }
      };
    } else {
      context.res = {
        body: customers
      };
    }
  } else if (req.method === "POST") {
    const newCustomer = req.body;
    if (newCustomer && newCustomer.id && newCustomer.name && newCustomer.email) {
      customers.push(newCustomer);
      context.res = {
        status: 201,
        body: newCustomer
      };
    } else {
      context.res = {
        status: 400,
        body: { error: "Invalid customer data" }
      };
    }
  } else {
    context.res = {
      status: 405,
      body: { error: "Method not allowed" }
    };
  }
};
