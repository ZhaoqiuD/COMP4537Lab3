// modules/utils.js
class Utils {
  static getDate() {
    // Must be server time
    return new Date();
  }

  static escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, c => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[c]));
  }
}

module.exports = Utils;
