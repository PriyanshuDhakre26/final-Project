module.exports = async function (context, req) {
  if (req.method === "POST") {
    const payment = req.body;
    if (payment && payment.amount && payment.method) {
      // Payment processing logic goes here (stubbed)
      context.res = {
        status: 201,
        body: { message: "Payment processed successfully", payment }
      };
    } else {
      context.res = {
        status: 400,
        body: { error: "Invalid payment data" }
      };
    }
  } else {
    context.res = {
      status: 405,
      body: { error: "Method not allowed" }
    };
  }
};
