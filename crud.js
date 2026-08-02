const http = require("http");
const fs   = require("fs");
const path = require("path");

const USERS_FILE = path.join(__dirname, "users.json");
const PORT = 3000;

// read all users from users.json
function readUsers() {
  return JSON.parse(fs.readFileSync(USERS_FILE, "utf8"));
}

// save the updated users array back to users.json
function writeUsers(users) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), "utf8");
}

// helper: send a JSON response with a given status code
function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

// helper: collect and parse the request body as JSON
function parseBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => (raw += chunk));
    req.on("end", () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const { method, url } = req;

  // POST /user — add a new user (email must be unique)
  if (method === "POST" && url === "/user") {
    try {
      const { name, age, email } = await parseBody(req);

      if (!name || !age || !email)
        return sendJSON(res, 400, { error: "name, age and email are required." });

      const users = readUsers();

      if (users.some((u) => u.email === email))
        return sendJSON(res, 409, { error: "Email already exists." });

      const newUser = {
        id: users.length > 0 ? users[users.length - 1].id + 1 : 1,
        name,
        age,
        email,
      };

      users.push(newUser);
      writeUsers(users);

      return sendJSON(res, 201, { message: "User created.", user: newUser });
    } catch (err) {
      return sendJSON(res, 500, { error: err.message });
    }
  }

  // GET /user — return all users
  if (method === "GET" && url === "/user") {
    try {
      return sendJSON(res, 200, readUsers());
    } catch (err) {
      return sendJSON(res, 500, { error: err.message });
    }
  }

  // match routes that have an :id segment  e.g. /user/5
  const idMatch = url.match(/^\/user\/(\d+)$/);

  // GET /user/:id — return one user by id
  if (method === "GET" && idMatch) {
    try {
      const id   = parseInt(idMatch[1]);
      const user = readUsers().find((u) => u.id === id);

      if (!user)
        return sendJSON(res, 404, { error: `User ${id} not found.` });

      return sendJSON(res, 200, user);
    } catch (err) {
      return sendJSON(res, 500, { error: err.message });
    }
  }

  // PATCH /user/:id — update name, age, or email of an existing user
  if (method === "PATCH" && idMatch) {
    try {
      const id    = parseInt(idMatch[1]);
      const body  = await parseBody(req);
      const users = readUsers();
      const index = users.findIndex((u) => u.id === id);

      if (index === -1)
        return sendJSON(res, 404, { error: `User ${id} not found.` });

      const { name, age, email } = body;

      if (name  !== undefined) users[index].name  = name;
      if (age   !== undefined) users[index].age   = age;
      if (email !== undefined) {
        if (users.some((u) => u.email === email && u.id !== id))
          return sendJSON(res, 409, { error: "Email already used by another user." });
        users[index].email = email;
      }

      writeUsers(users);
      return sendJSON(res, 200, { message: "User updated.", user: users[index] });
    } catch (err) {
      return sendJSON(res, 500, { error: err.message });
    }
  }

  // DELETE /user/:id — remove a user by id
  if (method === "DELETE" && idMatch) {
    try {
      const id    = parseInt(idMatch[1]);
      const users = readUsers();
      const index = users.findIndex((u) => u.id === id);

      if (index === -1)
        return sendJSON(res, 404, { error: `User ${id} not found.` });

      const deleted = users.splice(index, 1)[0];
      writeUsers(users);

      return sendJSON(res, 200, { message: `User ${id} deleted.`, user: deleted });
    } catch (err) {
      return sendJSON(res, 500, { error: err.message });
    }
  }

  // fallback — route not found
  sendJSON(res, 404, { error: "Route not found." });
});

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
