// server.js
const express = require('express');
const Utils = require('./modules/utils');
const MessageService = require('./modules/messageService');
const FileService = require('./modules/fileService');

class ApiServer {
  constructor({ port = process.env.PORT || 3000 } = {}) {
    this.port = port;
    this.app = express();
    this.msg = new MessageService();
    this.files = new FileService();
    this._setupRoutes();
  }

  _setupRoutes() {
    // Root hint
    this.app.get('/', (req, res) => {
      res.type('html').send(
        `<pre>Try:
GET /COMP4537/labs/3/getDate?name=John
GET /COMP4537/labs/3/writeFile?text=BCIT
GET /COMP4537/labs/3/readFile/file.txt
        </pre>`
      );
    });

    // Part B
    this.app.get('/COMP4537/labs/3/getDate', (req, res) => {
      const { name } = req.query;
      if (!name) return res.status(400).type('html')
        .send(this.msg.buildMissingNameHtml());

      const serverNow = Utils.getDate();
      const html = this.msg.buildGreetingHtml(name, serverNow);
      res.type('html').send(html);
    });

    // Part C.1: append text to file.txt
    this.app.get('/COMP4537/labs/3/writeFile', async (req, res) => {
      const { text } = req.query;
      if (!text) {
        return res.status(400).type('text/plain')
          .send('Missing required query ?text=...');
      }
      try {
        const fileName = 'file.txt'; // per spec
        await this.files.appendLine(fileName, text);
        res.type('text/plain').send(`Appended to ${fileName}: ${text}`);
      } catch (err) {
        console.error(err);
        res.status(500).type('text/plain').send('Internal Server Error');
      }
    });

    // Part C.2: read the file contents
    // e.g. /COMP4537/labs/3/readFile/file.txt
    this.app.get('/COMP4537/labs/3/readFile/:fileName', async (req, res) => {
      const { fileName } = req.params;
      try {
        const content = await this.files.readFile(fileName);
        if (content === null) {
          return res.status(404).type('text/plain')
            .send(`File not found: ${fileName}`);
        }
        // Display in browser (no download)
        res.type('text/plain').send(content);
      } catch (err) {
        if (/Invalid file name/i.test(err.message)) {
          return res.status(400).type('text/plain').send('Invalid file name (must end with .txt)');
        }
        console.error(err);
        res.status(500).type('text/plain').send('Internal Server Error');
      }
    });

    // 404
    this.app.use((req, res) => {
      res.status(404).type('text/plain').send('Not Found');
    });
  }

  start() {
    this.app.listen(this.port, () => {
      console.log(`Server running on port ${this.port}`);
    });
  }
}

new ApiServer().start();
