const users = [
  { username: "admin", password: "admin123" }
];

module.exports = async function (context, req) {
  if (req.method === "POST") {
    const { username, password } = req.body || {};
    const validUser = users.find(u => u.username === username && u.password === password);
    if (validUser) {
      context.res = {
        status: 200,
        body: { message: "Login successful" }
      };
    } else {
      context.res = {
        status: 401,
        body: { error: "Invalid username or password" }
      };
    }
  } else {
    context.res = {
      status: 405,
      body: { error: "Method not allowed" }
    };
  }
};
