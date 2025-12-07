# CLI Tool - Todo App

**Deň 8 Projekt** - NodeJS Internals Crash Course

**Cieľ**: Praktická aplikácia file I/O, command parsing, JSON manipulation

---

## 🎯 Features

```bash
# Add todo
node todo.js add "Buy milk"
# ✅ Added: Buy milk

# List todos
node todo.js list
# 1. [ ] Buy milk
# 2. [x] Learn NodeJS

# Mark done
node todo.js done 1
# ✅ Marked done: Buy milk

# Delete todo
node todo.js delete 1
# ✅ Deleted: Buy milk
```

---

## 📦 Setup

```bash
# Install dependencies
npm install

# Make executable (optional)
chmod +x todo.js

# Test
node todo.js --help
```

---

## ✅ Implementation Checklist

**Core Features**:
- [ ] `add <text>` - Add new todo
- [ ] `list` - List all todos (color done vs pending)
- [ ] `done <id>` - Mark todo as done
- [ ] `delete <id>` - Delete todo

**Bonus Features**:
- [ ] `clear` - Delete all completed todos
- [ ] `reset` - Delete all todos
- [ ] `edit <id> <new-text>` - Edit todo text
- [ ] `search <query>` - Search todos by text

**Error Handling**:
- [ ] Invalid ID (out of bounds)
- [ ] File read/write errors
- [ ] JSON parse errors (corrupted file)
- [ ] Missing command arguments

---

## 🧪 Testing

```bash
# Add todos
node todo.js add "Buy milk"
node todo.js add "Learn NodeJS"
node todo.js add "Build REST API"

# List
node todo.js list

# Mark done
node todo.js done 2

# List again (should show [x] for done)
node todo.js list

# Delete
node todo.js delete 1

# Final list
node todo.js list
```

---

## 📚 Learning Outcomes

✅ File I/O (fs.readFileSync, fs.writeFileSync)
✅ JSON parsing/stringifying
✅ Command-line argument parsing (yargs)
✅ Error handling (try/catch, file errors)
✅ Terminal colors (chalk - optional)

---

## 🔗 Resources

- [yargs Documentation](https://yargs.js.org/)
- [chalk Documentation](https://github.com/chalk/chalk)
- [NodeJS fs Module](https://nodejs.org/api/fs.html)

---

## 💡 Tips

1. **Start simple** - Implement add + list first, then done + delete
2. **Test incrementally** - After each command, test it works
3. **Error handling** - What if todos.json doesn't exist? Corrupted JSON?
4. **User experience** - Use chalk for colors (green = done, yellow = pending)
5. **Make it yours** - Add custom features (priority, tags, due dates)

---

## 🚀 Next Steps

After completion:
1. ✅ Commit to GitHub (`nodejs-cli-tool`)
2. ✅ Add screenshot to README
3. ✅ Optional: Publish to npm (`npx your-todo-cli`)
4. ✅ Move to Deň 9 - File Processor

---

**Good luck! 🎉**
