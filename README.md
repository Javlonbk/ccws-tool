# ccwc-tool

A simple Node.js command-line utility that works like Unix `wc` (word count).

It can count **lines, words, bytes, and characters** from a file or standard input.

---

## Usage

### Count from a file

```bash
# Default: lines, words, bytes
node ccwc.js test.txt

# Lines only
node ccwc.js -l test.txt

# Words only
node ccwc.js -w test.txt

# Bytes only
node ccwc.js -c test.txt

# Characters only
node ccwc.js -m test.txt