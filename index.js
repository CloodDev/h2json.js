const { parse } = require('node-html-parser');

function htmlToJson(html) {
  const root = parse(html);

  function nodeToJson(node) {
    if (node.nodeType === 3) {
      return node.text.trim();
    }

    const obj = {
      tag: node.rawTagName,
      attributes: node.attributes || {},
      children: []
    };

    if (node.childNodes && node.childNodes.length > 0) {
      obj.children = node.childNodes
        .map(child => nodeToJson(child))
        .filter(child => child !== '');
    }

    return obj;
  }

  return nodeToJson(root.firstChild || root);
}

module.exports = {
  htmlToJson,
};