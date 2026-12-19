(function () {
  'use strict';

  var STORAGE_KEY = 'payments-framework.payments';
  var payments = load();

  var form = document.getElementById('payment-form');
  var errorEl = document.getElementById('form-error');
  var rowsEl = document.getElementById('payment-rows');
  var emptyEl = document.getElementById('empty');
  var totalsEl = document.getElementById('totals');
  var filterEl = document.getElementById('filter');

  function load() {
    try {
      var data = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return Array.isArray(data) ? data : [];
    } catch (e) {
      return [];
    }
  }

  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payments));
  }

  function newId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  function formatMoney(amount, currency) {
    try {
      return new Intl.NumberFormat(undefined, { style: 'currency', currency: currency }).format(amount);
    } catch (e) {
      return amount.toFixed(2) + ' ' + currency;
    }
  }

  function el(tag, props, children) {
    var node = document.createElement(tag);
    if (props) Object.keys(props).forEach(function (k) { node[k] = props[k]; });
    (children || []).forEach(function (c) {
      node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return node;
  }

  function setStatus(id, status) {
    payments = payments.map(function (p) {
      return p.id === id ? Object.assign({}, p, { status: status }) : p;
    });
    save();
    render();
  }

  function remove(id) {
    if (!confirm('Delete this payment?')) return;
    payments = payments.filter(function (p) { return p.id !== id; });
    save();
    render();
  }

  function renderTotals() {
    var sums = {};
    payments.forEach(function (p) {
      if (p.status === 'cancelled') return;
      sums[p.currency] = (sums[p.currency] || 0) + p.amount;
    });
    totalsEl.textContent = '';
    Object.keys(sums).forEach(function (cur) {
      totalsEl.appendChild(el('span', { textContent: 'Total ' + cur + ': ' + formatMoney(sums[cur], cur) }));
    });
  }

  function render() {
    var filter = filterEl.value;
    var list = payments
      .filter(function (p) { return filter === 'all' || p.status === filter; })
      .sort(function (a, b) { return b.createdAt - a.createdAt; });

    rowsEl.textContent = '';
    list.forEach(function (p) {
      var actions = [];
      if (p.status === 'pending') {
        actions.push(el('button', { className: 'small', textContent: 'Complete', onclick: function () { setStatus(p.id, 'completed'); } }));
        actions.push(el('button', { className: 'small secondary', textContent: 'Cancel', onclick: function () { setStatus(p.id, 'cancelled'); } }));
      }
      actions.push(el('button', { className: 'small danger', textContent: 'Delete', onclick: function () { remove(p.id); } }));

      var payeeCell = el('td', null, [p.payee]);
      if (p.note) payeeCell.appendChild(el('span', { className: 'note', textContent: p.note }));

      rowsEl.appendChild(el('tr', null, [
        el('td', { textContent: new Date(p.createdAt).toLocaleDateString() }),
        payeeCell,
        el('td', { textContent: formatMoney(p.amount, p.currency) }),
        el('td', null, [el('span', { className: 'status ' + p.status, textContent: p.status })]),
        el('td', null, actions)
      ]));
    });

    emptyEl.style.display = list.length ? 'none' : 'block';
    renderTotals();
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var payee = document.getElementById('payee').value.trim();
    var amount = parseFloat(document.getElementById('amount').value);
    var currency = document.getElementById('currency').value;
    var note = document.getElementById('note').value.trim();

    if (!payee) { errorEl.textContent = 'Payee is required.'; return; }
    if (!isFinite(amount) || amount <= 0) { errorEl.textContent = 'Enter an amount greater than 0.'; return; }
    errorEl.textContent = '';

    payments.push({
      id: newId(),
      payee: payee,
      amount: Math.round(amount * 100) / 100,
      currency: currency,
      note: note,
      status: 'pending',
      createdAt: Date.now()
    });
    save();
    form.reset();
    render();
  });

  filterEl.addEventListener('change', render);
  render();
})();
