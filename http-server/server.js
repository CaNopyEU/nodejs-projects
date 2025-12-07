/**
 * Mini Express Clone - HTTP Server from Scratch
 *
 * Features:
 * - Middleware stack (logger, JSON body parser)
 * - Routing (GET /, GET /users, GET /users/:id, POST /users)
 * - Path params extraction
 * - Error handling (404, 500)
 *
 * Usage:
 *   node server.js
 *   curl http://localhost:3000/users
 */

const http = require('http');

// ============================================
// IN-MEMORY DATABASE
// ============================================

let users = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
];

let nextId = 3;

// ============================================
// MIDDLEWARE STACK
// ============================================

const middlewares = [];

/**
 * Register middleware
 * @param {Function} fn - Middleware function (req, res, next)
 */
function use(fn) {
  middlewares.push(fn);
}

// Logger middleware
use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  next();
});

// JSON body parser middleware (for POST/PUT)
use((req, res, next) => {
  if (req.method === 'POST' || req.method === 'PUT') {
    let body = '';

    req.on('data', (chunk) => {
      body += chunk.toString();
    });

    req.on('end', () => {
      try {
        req.body = body ? JSON.parse(body) : {};
        next();
      } catch (error) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Invalid JSON' }));
      }
    });
  } else {
    next();
  }
});

// ============================================
// ROUTING
// ============================================

const routes = [];

/**
 * Register route
 * @param {string} method - HTTP method (GET, POST, etc.)
 * @param {string} path - URL path (e.g., "/users/:id")
 * @param {Function} handler - Route handler (req, res)
 */
function route(method, path, handler) {
  routes.push({ method, path, handler });
}

// ============================================
// ROUTE HANDLERS
// ============================================

// GET / - Root
route('GET', '/', (req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello, World!\n\nAvailable endpoints:\n- GET /\n- GET /users\n- GET /users/:id\n- POST /users');
});

// GET /users - Get all users
route('GET', '/users', (req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(users, null, 2));
});

// GET /users/:id - Get single user
route('GET', '/users/:id', (req, res) => {
  // TODO: Extract ID from req.params (you need to implement path params extraction!)
  // For now, hardcoded:
  const userId = parseInt(req.url.split('/')[2]); // Naive implementation

  const user = users.find((u) => u.id === userId);

  if (!user) {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'User not found' }));
    return;
  }

  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(user, null, 2));
});

// POST /users - Create user
route('POST', '/users', (req, res) => {
    if(!req.body.name || req.body.name.trim() === '') {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({error: 'Name is required'}));
        return;
    }
  const newUser = {
    id: nextId++,
    name: req.body.name || 'Unknown',
  };

  users.push(newUser);

  res.writeHead(201, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(newUser, null, 2));
});

// ============================================
// PATH MATCHING (simple version)
// ============================================

/**
 * Check if request path matches route pattern
 * @param {string} pattern - Route pattern (e.g., "/users/:id")
 * @param {string} url - Request URL (e.g., "/users/1")
 * @returns {Object|null} - Params object or null if no match
 */
function matchPath(pattern, url) {
  // TODO: Implement proper path params extraction
  // For now, simple exact match:
  if (pattern === url) {
    return {};
  }

  // Naive :id support
  if (pattern.includes(':id')) {
    const patternParts = pattern.split('/');
    const urlParts = url.split('/');

    if (patternParts.length !== urlParts.length) {
      return null;
    }

    const params = {};

    for (let i = 0; i < patternParts.length; i++) {
      if (patternParts[i].startsWith(':')) {
        const paramName = patternParts[i].slice(1); // Remove ':'
        params[paramName] = urlParts[i];
      } else if (patternParts[i] !== urlParts[i]) {
        return null; // Mismatch
      }
    }

    return params;
  }

  return null;
}

// ============================================
// CREATE HTTP SERVER
// ============================================

const server = http.createServer((req, res) => {
  let middlewareIndex = 0;

  // Execute middleware chain
  function next() {
    if (middlewareIndex < middlewares.length) {
      const middleware = middlewares[middlewareIndex++];
      middleware(req, res, next);
    } else {
      // Find matching route
      let matchedRoute = null;

      for (const route of routes) {
        if (route.method === req.method) {
          const params = matchPath(route.path, req.url);
          if (params !== null) {
            req.params = params;
            matchedRoute = route;
            break;
          }
        }
      }

      // Execute route handler or 404
      if (matchedRoute) {
        try {
          matchedRoute.handler(req, res);
        } catch (error) {
          console.error('Error in route handler:', error);
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Internal Server Error' }));
        }
      } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Not Found' }));
      }
    }
  }

  next();
});

// ============================================
// START SERVER
// ============================================

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log('\nAvailable endpoints:');
  console.log('  GET  /');
  console.log('  GET  /users');
  console.log('  GET  /users/:id');
  console.log('  POST /users');
  console.log('\nTest with curl:');
  console.log(`  curl http://localhost:${PORT}/users`);
});
