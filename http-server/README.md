# HTTP Server - Mini Express Clone

**Deň 10 Projekt** - NodeJS Internals Crash Course

**Cieľ**: Pochopiť ako Express funguje pod kapotou (routing, middleware)

---

## 🎯 Features

```bash
# Run server
node server.js
# Server running on http://localhost:3000

# API endpoints:
GET  /           → "Hello, World!"
GET  /users      → [{ id: 1, name: "Alice" }, ...]
GET  /users/:id  → { id: 1, name: "Alice" }
POST /users      → Create user (JSON body)
```

---

## 📦 Setup

```bash
# No dependencies needed! (raw http module)
# Just run:
node server.js
```

---

## ✅ Implementation Checklist

**Core Features**:
- [ ] Middleware stack (logger, JSON body parser)
- [ ] Routing (GET /, GET /users, POST /users)
- [ ] Path params (GET /users/:id)
- [ ] JSON body parsing
- [ ] Error handling (404, 500)

**Bonus Features**:
- [ ] PUT /users/:id (update user)
- [ ] DELETE /users/:id (delete user)
- [ ] Query params (GET /users?sort=name)
- [ ] CORS headers
- [ ] Request validation (required fields)

**Testing**:
- [ ] Test all endpoints with curl
- [ ] Error handling (invalid ID, missing body)
- [ ] Concurrent requests (multiple curl in parallel)

---

## 🧪 Testing

```bash
# Start server
node server.js

# GET root
curl http://localhost:3000/

# GET all users
curl http://localhost:3000/users

# GET single user
curl http://localhost:3000/users/1

# POST new user
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Charlie"}'

# GET updated users list
curl http://localhost:3000/users
```

---

## 📚 Learning Outcomes

✅ HTTP request/response cycle (raw http module)
✅ Middleware pattern implementation (logger, body parser)
✅ Routing logic (path matching, params extraction)
✅ Ako Express funguje pod kapotou
✅ Error handling (404, 500, validation)

---

## 🔗 Resources

- [NodeJS HTTP Module](https://nodejs.org/api/http.html)
- [Understanding Middleware](https://expressjs.com/en/guide/using-middleware.html)
- [Express Routing](https://expressjs.com/en/guide/routing.html)

---

## 💡 Tips

1. **Start simple** - Implement middleware stack first, then routing
2. **Path params** - Use regex or split('/') to extract :id
3. **Body parsing** - Listen to 'data' and 'end' events
4. **Error handling** - Wrap route handlers in try/catch
5. **Test thoroughly** - Use curl or Postman to test all endpoints

---

## 🚀 Comparison: Raw HTTP vs Express

**Raw HTTP (this project)**:
```js
const http = require('http');

http.createServer((req, res) => {
  if (req.url === '/users' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(users));
  }
}).listen(3000);
```

**Express (framework magic)**:
```js
const express = require('express');
const app = express();

app.get('/users', (req, res) => {
  res.json(users);
});

app.listen(3000);
```

**What Express does**:
- ✅ Routing (you implemented this!)
- ✅ Middleware (you implemented this!)
- ✅ Body parsing (you implemented this!)
- ✅ Path params (you implemented this!)

---

## 🚀 Next Steps

After completion:
1. ✅ Commit to GitHub (`nodejs-http-server`)
2. ✅ Add Postman collection (API docs)
3. ✅ Optional: Add Express comparison (speed, features)
4. ✅ **Crash Course Completed!** 🎉

---

**What's next?**
- [ ] Option 1: Fullstack projekty (Express + PostgreSQL/MongoDB)
- [ ] Option 2: Advanced NodeJS (C++ addons, performance tuning)
- [ ] Option 3: Extensions (+5 optional projektov)

---

**Good luck! 🎉**
