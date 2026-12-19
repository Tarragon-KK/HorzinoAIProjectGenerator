(function () {
  var S = window.SLICE;

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function renderSummary() {
    var box = document.getElementById('summary');
    var personas = {};
    S.nodes.forEach(function (n) { n.personas.forEach(function (p) { personas[p.name] = true; }); });
    var items = [
      ['Nodes', S.nodes.length],
      ['Existing', S.nodes.filter(function (n) { return n.status === 'existing'; }).length],
      ['Undefined', S.nodes.filter(function (n) { return n.status === 'undefined'; }).length],
      ['Connections', S.connections.length],
      ['Personas', Object.keys(personas).length]
    ];
    items.forEach(function (it) {
      var c = el('div', 'card');
      c.appendChild(el('div', 'num', String(it[1])));
      c.appendChild(el('div', '', it[0]));
      box.appendChild(c);
    });
  }

  function renderNodes() {
    var box = document.getElementById('nodes');
    var filter = document.getElementById('statusFilter').value;
    box.textContent = '';
    S.nodes.filter(function (n) { return filter === 'all' || n.status === filter; }).forEach(function (n) {
      var card = el('div', 'node ' + n.status);
      card.appendChild(el('h3', '', n.title));
      var meta = el('div');
      meta.appendChild(el('span', 'badge', n.type));
      meta.appendChild(el('span', 'badge ' + n.status, n.status));
      card.appendChild(meta);
      card.appendChild(el('p', '', n.description));
      if (n.personas.length) {
        var ul = el('ul');
        n.personas.forEach(function (p) {
          ul.appendChild(el('li', '', p.name + ' (' + p.jobTitle + ') - ' + p.involvement));
        });
        card.appendChild(el('strong', '', 'Personas'));
        card.appendChild(ul);
      }
      box.appendChild(card);
    });
  }

  function renderConnections() {
    var ul = document.getElementById('connections');
    S.connections.forEach(function (c) {
      ul.appendChild(el('li', '', c.from + '  \u2192 [' + c.type + ']  \u2192 ' + c.to));
    });
  }

  function renderStory() {
    var box = document.getElementById('story');
    S.story.forEach(function (s, i) {
      var d = el('div', 'step');
      d.appendChild(el('h3', '', (i + 1) + '. ' + s.title));
      d.appendChild(el('p', '', s.text));
      d.appendChild(el('p', 'muted', 'Involves: ' + s.nodes.join(', ')));
      box.appendChild(d);
    });
  }

  function setupPay() {
    var payer = document.getElementById('payer');
    S.nodes.forEach(function (n) {
      n.personas.forEach(function (p) {
        var o = el('option', '', p.name);
        o.value = p.name;
        payer.appendChild(o);
      });
    });
    var count = 0;
    document.getElementById('payForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var amount = parseFloat(document.getElementById('amount').value);
      if (!(amount > 0)) return;
      count += 1;
      var r = el('div', 'receipt');
      var lines = [
        'RECEIPT #' + String(1000 + count),
        'Payer: ' + payer.value,
        'Amount: ' + amount.toFixed(2),
        'Processed by: Payments framework',
        'Date: ' + new Date().toLocaleString()
      ];
      lines.forEach(function (l) { r.appendChild(el('div', '', l)); });
      var box = document.getElementById('receipts');
      box.insertBefore(r, box.firstChild);
    });
  }

  document.getElementById('statusFilter').addEventListener('change', renderNodes);
  renderSummary();
  renderNodes();
  renderConnections();
  renderStory();
  setupPay();
})();
