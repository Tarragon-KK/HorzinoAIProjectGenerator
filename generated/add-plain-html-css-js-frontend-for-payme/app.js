(function () {
  'use strict';
  var KEY = 'payments-framework:payments';
  var payments = load();

  var form = document.getElementById('payment-form');
  var errorEl = document.getElementById('form-error');
  var tbody = document.getElementById('payments');
  var emptyEl = document.getElementById('empty');
  var filterEl = document.getElementById('filter');
  var summaryEl = document.getElementById('summary');

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; }
  }
  function save() { localStorage.setItem(KEY, JSON.stringify(payments)); }
  function id() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function fmt(amount, currency) {
    try { return new Intl.NumberFormat(undefined, { style: 'currency', currency: currency }).format(amount); }
    catch (e) { return amount.toFixed(2) + ' ' + currency; }
  }
  function el(tag, text, cls) {
    var e = document.createElement(tag);
    if (text != null) e.textContent = text;
    if (cls) e.className = cls;
    return e;
  }

  // Simulated processing: most payments succeed, some fail.
  function process(p) {
    setTimeout(function () {
      var target = payments.find(function (x) { return x.id === p.id; });
      if (target && target.status === 'pending') {
        target.status = Math.random() < 0.85 ? 'completed' : 'failed';
        save(); render();
      }
    }, 1500);
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var amount = parseFloat(document.getElementById('amount').value);
    var payer = document.getElementById('payer').value.trim();
    var payee = document.getElementById('payee').value.trim();
    if (!payer || !payee || !(amount > 0)) {
      errorEl.textContent = 'Please enter a payer, payee and positive amount.';
      errorEl.hidden = false;
      return;
    }
    errorEl.hidden = true;
    var p = {
      id: id(),
      date: new Date().toISOString(),
      payer: payer,
      payee: payee,
      amount: Math.round(amount * 100) / 100,
      currency: document.getElementById('currency').value,
      method: document.getElementById('method').value,
      note: document.getElementById('note').value.trim(),
      status: 'pending'
    };
    payments.unshift(p);
    save(); render(); process(p);
    form.reset();
  });

  filterEl.addEventListener('change', render);

  document.getElementById('clear').addEventListener('click', function () {
    if (confirm('Delete all payments?')) { payments = []; save(); render(); }
  });

  function setStatus(pid, status) {
    var p = payments.find(function (x) { return x.id === pid; });
    if (p) { p.status = status; save(); render(); if (status === 'pending') process(p); }
  }
  function remove(pid) {
    payments = payments.filter(function (x) { return x.id !== pid; });
    save(); render();
  }

  function button(label, cls, fn) {
    var b = el('button', label, 'small ' + (cls || ''));
    b.type = 'button';
    b.addEventListener('click', fn);
    return b;
  }

  function renderSummary() {
    summaryEl.innerHTML = '';
    var counts = { pending: 0, completed: 0, failed: 0, refunded: 0 };
    var totals = {};
    payments.forEach(function (p) {
      counts[p.status]++;
      if (p.status === 'completed') totals[p.currency] = (totals[p.currency] || 0) + p.amount;
    });
    Object.keys(counts).forEach(function (k) {
      summaryEl.appendChild(el('div', k.charAt(0).toUpperCase() + k.slice(1) + ': ' + counts[k]));
    });
    Object.keys(totals).forEach(function (c) {
      summaryEl.appendChild(el('div', 'Settled ' + c + ': ' + fmt(totals[c], c)));
    });
  }

  function render() {
    var f = filterEl.value;
    var list = payments.filter(function (p) { return f === 'all' || p.status === f; });
    tbody.innerHTML = '';
    list.forEach(function (p) {
      var tr = document.createElement('tr');
      tr.title = p.note || '';
      tr.appendChild(el('td', new Date(p.date).toLocaleString()));
      tr.appendChild(el('td', p.payer));
      tr.appendChild(el('td', p.payee));
      tr.appendChild(el('td', fmt(p.amount, p.currency)));
      tr.appendChild(el('td', p.method));
      var st = el('td');
      st.appendChild(el('span', p.status, 'badge ' + p.status));
      tr.appendChild(st);
      var actions = el('td');
      if (p.status === 'completed') actions.appendChild(button('Refund', '', function () { setStatus(p.id, 'refunded'); }));
      if (p.status === 'failed') actions.appendChild(button('Retry', 'ok', function () { setStatus(p.id, 'pending'); }));
      actions.appendChild(button('Delete', 'danger', function () { remove(p.id); }));
      tr.appendChild(actions);
      tbody.appendChild(tr);
    });
    emptyEl.hidden = list.length > 0;
    renderSummary();
  }

  // Resume any payments left pending from a previous session.
  payments.filter(function (p) { return p.status === 'pending'; }).forEach(process);
  render();
})();
