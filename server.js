// server.js
const express = require('express');
const Utils = require('./modules/utils');
const MessageService = require('./modules/messageService');

class ApiServer {
  constructor({ port = process.env.PORT || 3000 } = {}) {
    this.port = port;
    this.app = express();
    this.msg = new MessageService();
    this._setupRoutes();
  }

  _setupRoutes() {
    // Friendly root hint
    this.app.get('/', (req, res) => {
      res.type('html').send(
        `<pre>Try:
/COMP4537/labs/3/getDate?name=John
        </pre>`
      );
    });

    // Lab endpoint (https is handled by the hosting platform)
    this.app.get('/COMP4537/labs/3/getDate', (req, res) => {
      const { name } = req.query;

      if (!name) {
        return res.status(400).type('html').send(this.msg.buildMissingNameHtml());
      }

      const serverNow = Utils.getDate();   // server time
      const html = this.msg.buildGreetingHtml(name, serverNow);
      res.type('html').send(html);
    });

    // 404
    this.app.use((req, res) => {
      res.status(404).type('text').send('Not Found');
    });
  }

  start() {
    this.app.listen(this.port, () => {
      console.log(`Server running on port ${this.port}`);
    });
  }
}

// Bootstrap
new ApiServer().start();
