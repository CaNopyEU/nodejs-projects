# File Processor - CSV to JSON

**Deň 9 Projekt** - NodeJS Internals Crash Course

**Cieľ**: Memory-efficient large file processing using Streams

---

## 🎯 Features

```bash
# Process large CSV (100MB+)
node processor.js input.csv output.json

# Features:
# - Filter rows (e.g., age > 18)
# - Transform data (e.g., lowercase names)
# - Memory usage: <100MB (streaming!)
# - Progress indicator
```

---

## 📦 Setup

```bash
# Install dependencies
npm install

# Generate sample CSV (100k rows, ~10MB)
node generate-csv.js

# Process CSV
node processor.js sample-data.csv output.json
```

---

## ✅ Implementation Checklist

**Core Features**:
- [ ] Read CSV file (streaming)
- [ ] Parse CSV rows (csv-parser)
- [ ] Filter rows (age > 18)
- [ ] Transform data (lowercase names)
- [ ] Write JSON output (streaming)
- [ ] Memory-efficient (<100MB RAM for 100MB file)

**Bonus Features**:
- [ ] Progress indicator (rows processed)
- [ ] Command-line arguments (filter criteria)
- [ ] Multiple output formats (CSV, XML, JSON)
- [ ] Error handling (invalid CSV, write errors)

**Performance**:
- [ ] Measure memory usage (process.memoryUsage())
- [ ] Measure processing time (console.time)
- [ ] Compare with non-streaming approach

---

## 🧪 Testing

```bash
# Generate sample CSV (100k rows)
node generate-csv.js

# Process CSV → JSON
node processor.js sample-data.csv output.json

# Check output
head -n 20 output.json

# Memory test (should be <100MB)
# Watch memory usage during processing
```

---

## 📚 Learning Outcomes

✅ Streams in practice (createReadStream, createWriteStream)
✅ Transform stream implementation
✅ Memory efficiency (process large files with low RAM)
✅ Backpressure handling (automatic with pipe())
✅ CSV parsing (csv-parser library)

---

## 🔗 Resources

- [NodeJS Streams](https://nodejs.org/api/stream.html)
- [csv-parser](https://www.npmjs.com/package/csv-parser)
- [Stream Handbook](https://github.com/substack/stream-handbook)

---

## 💡 Tips

1. **Start with small file** - Test with 1000 rows first, then scale to 100k
2. **Monitor memory** - Use `process.memoryUsage()` to verify <100MB
3. **Pipe correctly** - `readable.pipe(transform).pipe(writable)`
4. **Handle errors** - Listen to 'error' event on each stream
5. **Progress indicator** - Count rows processed, print every 10k rows

---

## 🚀 Performance Comparison

**Non-streaming (bad)**:
```js
// Load entire file into memory (1GB file = 1GB RAM!)
const data = fs.readFileSync('large-file.csv', 'utf8');
const rows = data.split('\n');
const json = JSON.stringify(rows);
fs.writeFileSync('output.json', json);
```

**Streaming (good)**:
```js
// Process in chunks (1GB file = ~64KB RAM)
fs.createReadStream('large-file.csv')
  .pipe(csv())
  .pipe(transformStream)
  .pipe(fs.createWriteStream('output.json'));
```

---

## 🚀 Next Steps

After completion:
1. ✅ Commit to GitHub (`nodejs-file-processor`)
2. ✅ Add performance metrics to README (time, memory)
3. ✅ Optional: Support multiple output formats (XML, CSV)
4. ✅ Move to Deň 10 - HTTP Server

---

**Good luck! 🎉**
