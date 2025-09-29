const { promises: fs } = require('fs');
const path = require('path');

class FileService {
  constructor(baseDir = path.join(__dirname, '..', 'data')) {
    this.baseDir = baseDir;
    // Ensure data directory exists
    fs.mkdir(this.baseDir, { recursive: true }).catch(() => {});
  }

  // Only allow simple *.txt names to avoid path traversal
  _safePath(fileName) {
    if (!/^[\w.\- ]+\.txt$/i.test(fileName)) return null;
    return path.join(this.baseDir, fileName);
  }

  async appendLine(fileName, text) {
    const fp = this._safePath(fileName);
    if (!fp) throw new Error('Invalid file name');
    await fs.appendFile(fp, `${text}\n`, 'utf8'); // creates file if it doesn't exist
    return fp;
  }

  async readFile(fileName) {
    const fp = this._safePath(fileName);
    if (!fp) throw new Error('Invalid file name');
    try {
      return await fs.readFile(fp, 'utf8');
    } catch (err) {
      if (err.code === 'ENOENT') return null; // not found
      throw err;
    }
  }
}

module.exports = FileService;
