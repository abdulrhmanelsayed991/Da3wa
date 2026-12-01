/* Show all numbers as Arabic-Indic digits (٠١٢٣...). Touches visible text only, never attributes, URLs, inputs or code. */
(function () {
  var MAP = "٠١٢٣٤٥٦٧٨٩";
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, NOSCRIPT: 1, CODE: 1, PRE: 1 };
  var URLISH = /https?:\/\/|www\.|\.(com|site|app|net|org)\b|\/amany|\/wishes|\/admin/i;
  function conv(s) { return s.replace(/[0-9]/g, function (d) { return MAP.charAt(+d); }); }
  function fix(node) {
    var v = node.nodeValue;
    if (!v || !/[0-9]/.test(v)) return;
    var p = node.parentNode;
    if (!p || SKIP[p.nodeName] || (p.isContentEditable && p.nodeName !== "BODY")) return;
    if (URLISH.test(v)) return;
    var nv = conv(v);
    if (nv !== v) node.nodeValue = nv;
  }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { fix(root); return; }
    if (root.nodeType !== 1 || SKIP[root.nodeName]) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = w.nextNode())) fix(n);
  }
  function start() {
    walk(document.body);
    new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        if (m.type === "characterData") fix(m.target);
        else for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
      }
    }).observe(document.body, { subtree: true, childList: true, characterData: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
