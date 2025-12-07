const fs = require('fs');
const fsPromises = require('fs').promises;
const path = require('path');
const readLine = require('readline');

const TODOS_FILE = path.join(__dirname, 'data', 'todos.ndjson');

const loadTodosStream = async () => {
    try {
        const fileStream = fs.createReadStream(TODOS_FILE);
        const rl = readLine.createInterface({
            input: fileStream,
            crlfDelay: Infinity,
        })

        const todos = []
        for await (const line of rl) {
            if(line.trim()) {
                todos.push(JSON.parse(line));
            }
        }
        return todos
    } catch (err) {
        console.error('Error loading todos', err);
        return []
    }
}

const saveTodosStream = async (todosData) => {
    try {
        const writeStream = fs.createWriteStream(TODOS_FILE, 'utf-8')

        for(const todo of todosData) {
            writeStream.write(JSON.stringify(todo) + '\n')
        }

        return new Promise((resolve, reject) => {
            writeStream.end()
            writeStream.on('finish', resolve)
            writeStream.on('error', reject)
        })
    } catch (err) {
        console.error('Error saving todos:', err);
        throw err;
    }
}

const appendTodo = async (todo) => {
    try {
        await fsPromises.appendFile(TODOS_FILE, JSON.stringify(todo) + '\n', 'utf-8')
    } catch (err) {
        console.error('Error appending todo:', err)
        throw err;
    }
}

let todos = []
let currentId = 2;

(async () => {
    todos = await loadTodosStream();
    if (todos.length > 0) {
        currentId = Math.max(...todos.map(t => t.id));
    }
})()

function getNextId() {
    return currentId = currentId + 1;
}
const cache = new Map();
const CACHE_LIMIT = 100

const setCache = (key, value) => {
    if (cache.size >= CACHE_LIMIT) {
        const firstKey = cache.keys().next().value;
        cache.delete(firstKey);
    }
    cache.set(key, value);
}

const getCache = (key) => {
    return cache.get(key);
}

const invalidateCache = (...keys) => {
    keys.forEach(key => cache.delete(key));
}


const rateLimits = new Map()
const RATE_LIMIT_WINDOW = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 100000;

const rateLimitMiddleware = (req, res, next) => {
    const ip = req.ip || req.connection.remoteAddress;
    const now = Date.now();

    if(!rateLimits.has(ip)) {
        rateLimits.set(ip, {
            requests: [],
            firstRequest: now,
        });
    }

    const record = rateLimits.get(ip);
    record.requests = record.requests.filter(
        timestamp => now - timestamp < RATE_LIMIT_WINDOW
    )

    if(record.requests.length >= RATE_LIMIT_MAX_REQUESTS) {
        return res.status(429).json({
            message: 'Too many requests, pls try again later.',
            retryAfter: Math.ceil(RATE_LIMIT_WINDOW / 1000),
        })
    }

    record.requests.push(now);
    rateLimits.set(ip, record);

    next()
}

setInterval(() => {
    const now = Date.now();
    for (const [ip, record] of rateLimits.entries()) {
        if(now - record.firstRequest > RATE_LIMIT_WINDOW && record.requests.length === 0) {
            rateLimits.delete(ip)
        }
    }
    console.log(`Rate limit cleanup: ${rateLimits.size} IPs tracked`)
}, 10 * 60 * 1000)

const express = require('express');
const cors = require('cors');
const app = express();

app.use(express.json())
app.use(cors());
app.use(rateLimitMiddleware);

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next()
})


app.get('/', (req, res) => {
    res.json({ 'v1':
            [
                {
                    url: '/todos', method: 'GET',
                },
                {
                    url: '/todos', method: 'POST',
                }
            ]
    }
    );
})

app.get('/todos/', (req, res) => {
    const cached = getCache('todos')
    if(cached) return res.send(cached)
    const todosDto = todos.map(todo => {
        return {
            id: todo.id,
            name: todo.name,
            done: todo.done
        }
    })
    setCache('todos', todosDto)
    res.json(todosDto)
})

app.get('/todos/:id', (req, res) => {
    const todoId = Number(req.params.id);

    const cached = getCache(`todo:${todoId}`)
    if(cached) {
        return res.json(cached)
    }

    const todo = todos.find(todo => todo.id === todoId);
    if(!todo) {
       return res.status(404).send({message: 'No todo with this id'});
    }
    setCache(`todo:${todoId}`, todo)
    return res.json(todo);
})

app.post('/todos', async (req, res) => {
    const {name} = req.body;
    if (!name) {
        return res.status(400).send({message: 'Name is required'});
    }
    const todo = {
        id: getNextId(),
        name,
        done: false,
    }
    todos.push(todo);

    await appendTodo(todo);
    invalidateCache('todos');
    return res.json(todo);
})

app.delete('/todos/:id', async (req, res) => {
    const todoId = Number(req.params.id);
    if(!todoId) {
        return res.status(404).send({message: 'No todo with this id'});
    }
    todos = todos.filter(todo => todo.id !== todoId);
    await saveTodosStream(todos);
    invalidateCache('todos', `todo:${todoId}`);
    return res.status(204).send();
})

app.put('/todos/:id', async (req, res) => {
    const todoId = Number(req.params.id);
    const { name, done } = req.body;

    const idx = todos.findIndex(todo => todo.id === todoId);
    if(idx === -1) {
        return res.status(404).send({message: 'No todo with this id'});
    }

    if(!name) {
        return res.status(400).send({message: 'Name is required'});
    }
    todos[idx] = {
        ...todos[idx],
        name,
        done,
    }
    await saveTodosStream(todos);
    invalidateCache('todos', `todo:${todoId}`);
    return res.status(200).send(todos[idx])
})

app.use((req, res) => {
    res.status(404).json({message: 'Not Found'});
})

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({error: 'Internal Server Error'});
})

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});