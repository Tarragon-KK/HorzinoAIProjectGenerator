(function () {
  var model = {
    name: 'ArchiMate Quickstart',
    nodes: [
      { name: 'Customer', type: 'actor', description: '' },
      { name: 'Support agent', type: 'actor', description: '' },
      { name: 'Web shop', type: 'application', description: 'The storefront customers browse and order from.' },
      { name: 'Order service', type: 'application', description: '' },
      { name: 'Payment gateway', type: 'application', description: 'Third-party gateway; its contract ends this year.' },
      { name: 'CRM', type: 'application', description: '' },
      { name: 'Order', type: 'data', description: '' },
      { name: 'Customer record', type: 'data', description: '' }
    ]
  };

  var layerTitles = { actor: 'Actors', application: 'Applications', data: 'Data' };
  var types = [];
  model.nodes.forEach(function (n) { if (types.indexOf(n.type) === -1) types.push(n.type); });
  var active = {};
  types.forEach(function (t) { active[t] = true; });
  var selected = null;

  var searchEl = document.getElementById('search');
  var filtersEl = document.getElementById('filters');
  var layersEl = document.getElementById('layers');
  var detailsEl = document.getElementById('details');

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  types.forEach(function (t) {
    var label = el('label');
    var cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = true;
    cb.addEventListener('change', function () { active[t] = cb.checked; render(); });
    label.appendChild(cb);
    label.appendChild(document.createTextNode(' ' + (layerTitles[t] || t)));
    filtersEl.appendChild(label);
  });

  searchEl.addEventListener('input', render);

  function renderDetails() {
    detailsEl.innerHTML = '';
    detailsEl.appendChild(el('h2', null, 'Details'));
    if (!selected) {
      detailsEl.appendChild(el('p', 'muted', 'Select an element to see its details.'));
      return;
    }
    detailsEl.appendChild(el('h3', null, selected.name));
    detailsEl.appendChild(el('p', null, 'Type: ' + selected.type));
    detailsEl.appendChild(selected.description
      ? el('p', null, selected.description)
      : el('p', 'muted', 'No description yet.'));
  }

  function render() {
    var q = searchEl.value.trim().toLowerCase();
    layersEl.innerHTML = '';
    var shown = 0;
    types.forEach(function (t) {
      if (!active[t]) return;
      var items = model.nodes.filter(function (n) {
        return n.type === t && (!q || n.name.toLowerCase().indexOf(q) !== -1 || n.description.toLowerCase().indexOf(q) !== -1);
      });
      if (!items.length) return;
      var layer = el('section', 'layer ' + (layerTitles[t] ? t : 'other'));
      layer.appendChild(el('h2', null, layerTitles[t] || t));
      var cards = el('div', 'cards');
      items.forEach(function (n) {
        var card = el('button', 'card' + (selected === n ? ' selected' : ''));
        card.type = 'button';
        card.appendChild(el('strong', null, n.name));
        card.appendChild(el('span', 'type', n.type));
        card.addEventListener('click', function () { selected = n; render(); });
        cards.appendChild(card);
        shown++;
      });
      layer.appendChild(cards);
      layersEl.appendChild(layer);
    });
    if (!shown) layersEl.appendChild(el('p', 'empty', 'No elements match.'));
    renderDetails();
  }

  render();
})();
