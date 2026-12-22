(function () {
  'use strict';

  var STORAGE_KEY = 'payments-framework.payments';
  var payments = load();

  var form = document.getElementById('payment-form');
  var errorEl = document.getElementById('form-error');
  var listEl = document.getElementById('payment-list');
  var emptyEl = document.getElementById('empty');
  var filterEl = document.getElementById('filter');
  var totalsEl = document.getElementById('totals');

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
    return 'pay_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function formatMoney(amount, currency) {
    try {
      return new Intl.NumberFormat(undefined, { style: 'currency', currency: currency }).format(amount);
    } catch (e) {
      return amount.toFixed(2) + ' ' + currency;
    }
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var payer = document.getElementById('payer').value.trim();
    var payee = document.getElementById('payee').value.trim();
    var amount = parseFloat(document.getElementById('amount').value);
    var currency = document.getElementById('currency').value;
    var method = document.getElementById('method').value;
    var note = document.getElementById('note').value.trim();

    if (!payer || !payee) { errorEl.textContent = 'Payer and payee are required.'; return; }
    if (payer.toLowerCase() === payee.toLowerCase()) { errorEl.textContent = 'Payer and payee must differ.'; return; }
    if (!isFinite(amount) || amount <= 0) { errorEl.textContent = 'Amount must be greater than zero.'; return; }

    errorEl.textContent = '';
    payments.unshift({
      id: newId(),
      payer: payer,
      payee: payee,
      amount: Math.round(amount * 100) / 100,
      currency: currency,
      method: method,
      note: note,
      status: 'pending',
      createdAt: new Date().toISOString()
    });
    save();
    form.reset();
    render();
  });

  filterEl.addEventListener('change', render);

  listEl.addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-action]');
    if (!btn) return;
    var id = btn.getAttribute('data-id');
    var action = btn.getAttribute('data-action');
    var p = payments.find(function (x) { return x.id === id; });
    if (!p) return;

    if (action === 'delete') {
      if (!confirm('Delete this payment?')) return;
      payments = payments.filter(function (x) { return x.id !== id; });
    } else if (action === 'complete' && p.status === 'pending') {
      p.status = 'completed';
    } else if (action === 'fail' && p.status === 'pending') {
      p.status = 'failed';
    } else if (action === 'refund' && p.status === 'completed') {
      p.status = 'refunded';
    } else if (action === 'retry' && p.status === 'failed') {
      p.status = 'pending';
    }
    p.updatedAt = new Date().toISOString();
    save();
    render();
  });

  function button(label, action, id, cls) {
    var b = document.createElement('button');
    b.textContent = label;
    b.setAttribute('data-action', action);
    b.setAttribute('data-id', id);
    if (cls) b.className = cls;
    return b;
  }

  function renderTotals() {
    var sums = {};
    payments.forEach(function (p) {
      if (p.status !== 'completed') return;
      sums[p.currency] = (sums[p.currency] || 0) + p.amount;
    });
    totalsEl.innerHTML = '';
    var keys = Object.keys(sums);
    if (!keys.length) return;
    keys.forEach(function (c) {
      var s = document.createElement('span');
      s.textContent = 'Completed ' + c + ': ' + formatMoney(sums[c], c);
      totalsEl.appendChild(s);
    });
  }

  function render() {
    var filter = filterEl.value;
    var visible = payments.filter(function (p) { return filter === 'all' || p.status === filter; });
    listEl.innerHTML = '';
    emptyEl.style.display = visible.length ? 'none' : 'block';
    emptyEl.textContent = payments.length ? 'No payments match this filter.' : 'No payments yet.';

    visible.forEach(function (p) {
      var li = document.createElement('li');
      li.className = 'payment';

      var top = document.createElement('div');
      top.className = 'payment-top';
      var amt = document.createElement('span');
      amt.className = 'amount';
      amt.textContent = formatMoney(p.amount, p.currency);
      var badge = document.createElement('span');
      badge.className = 'badge ' + p.status;
      badge.textContent = p.status;
      top.appendChild(amt);
      top.appendChild(badge);

      var meta = document.createElement('div');
      meta.className = 'meta';
      meta.textContent = p.payer + ' \u2192 ' + p.payee + ' \u00b7 ' + p.method.replace('_', ' ') +
        ' \u00b7 ' + new Date(p.createdAt).toLocaleString() + (p.note ? ' \u00b7 ' + p.note : '');

      var actions = document.createElement('div');
      actions.className = 'actions';
      if (p.status === 'pending') {
        actions.appendChild(button('Complete', 'complete', p.id));
        actions.appendChild(button('Mark failed', 'fail', p.id, 'secondary'));
      } else if (p.status === 'completed') {
        actions.appendChild(button('Refund', 'refund', p.id, 'secondary'));
      } else if (p.status === 'failed') {
        actions.appendChild(button('Retry', 'retry', p.id));
      }
      actions.appendChild(button('Delete', 'delete', p.id, 'danger'));

      li.appendChild(top);
      li.appendChild(meta);
      li.appendChild(actions);
      listEl.appendChild(li);
    });

    renderTotals();
  }

  render();
})();
