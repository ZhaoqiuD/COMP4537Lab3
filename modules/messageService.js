const Utils = require('./utils');
const en = require('../lang/en/en.json');

class MessageService {
    constructor(locale = en) {
        this.locale = locale;
    }

    /**
     * Builds the final HTML response (entire message styled in blue).
     * - name: raw user input from query (?name=...)
     * - date: Date object (server time)
     */
    buildGreetingHtml(name, date) {
        const safeName = Utils.escapeHtml(name || '');
        const text = this.locale.greeting.replace('%1', safeName) + date.toString();
        return `<p style="color: blue;">${text}</p>`;
    }

    buildMissingNameHtml() {
        return `<p style="color: blue;">Please provide your name as a query string, e.g., ?name=John</p>`;
    }
}

module.exports = MessageService;
