/* State late fee calculator: dates, flat fee, state-limit check and a copyable invoice line */
(function () {
  var box = document.getElementById('miniCalc');
  if (!box) { return; }
  var $ = function (id) { return document.getElementById(id); };
  var st = (window.GST_STATES || {})[box.getAttribute('data-state')] || null;
  var amt = $('lfAmount'), due = $('lfDue'), asof = $('lfAsOf'), days = $('lfDays'), rate = $('lfRate'), flat = $('lfFlat');
  var out = $('lfResult'), chk = $('lfCheck'), line = $('lfLine'), btn = $('lfCopy');
  var DAY = 86400000;

  function num(el) { var n = parseFloat(el.value); return isFinite(n) && n > 0 ? n : 0; }
  function parse(v) { var p = (v || '').split('-'); return p.length === 3 ? Date.UTC(+p[0], +p[1] - 1, +p[2]) : NaN; }
  function iso(t) { return new Date(t).toISOString().slice(0, 10); }
  function nice(t) { return new Date(t).toLocaleDateString('en-US', { timeZone: 'UTC', month: 'short', day: 'numeric', year: 'numeric' }); }
  function money(n) { return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function pct(n) { return String(Math.round(n * 100) / 100); }

  function limit(a) {
    if (!st) { return null; }
    if (st.under && a < st.under[0]) { return st.under[1]; }
    if (st.over && a > st.over) { return null; }
    return st.cap;
  }

  function render() {
    var a = num(amt), d = num(days), r = num(rate), f = num(flat);
    var interest = Math.round(a * (r / 100) / 30 * d * 100) / 100;
    var fee = d > 0 ? interest + f : 0;
    out.innerHTML = 'Late fee: <strong>' + money(fee) + '</strong> · Total owed: <strong>' + money(a + fee) + '</strong>';

    var yr = r * 12, cap = limit(a), msg = [], bad = false;
    if (st) {
      if (cap !== null && yr > cap + 0.001) {
        bad = true;
        msg.push('<strong>' + pct(yr) + '% a year is over the ' + pct(cap) + '% line for ' + st.n + '.</strong> Try ' + pct(Math.floor(cap / 12 * 100) / 100) + '% a month or less.');
      } else if (cap !== null) {
        msg.push('<strong>' + pct(yr) + '% a year is within the ' + pct(cap) + '% line for ' + st.n + '.</strong>');
      } else {
        msg.push('<strong>' + pct(yr) + '% a year — no fixed cap applies here in ' + st.n + '</strong>, but the rate has to be agreed in writing and reasonable.');
        if (yr > 24) { bad = true; msg.push('Above 24% a year, a court is more likely to treat it as a penalty.'); }
      }
      msg.push(st.note);
      if (st.flat && f > a * st.flat / 100 && a > 0) { bad = true; msg.push('A one-time late charge in ' + st.n + ' is limited to ' + st.flat + '% of the payment (' + money(a * st.flat / 100) + ' here).'); }
      if (f > 0 && r > 0) { msg.push('Charging a flat fee and interest together? <a href="/blog/flat-late-fee-and-interest.html">Check how courts treat stacking them</a>.'); }
    }
    chk.innerHTML = msg.join(' ');
    chk.className = 'lf-check' + (bad ? ' lf-warn' : '');

    var t = parse(due.value), parts = [];
    if (r > 0) { parts.push(pct(r) + '% per month on ' + money(a)); }
    if (f > 0) { parts.push('flat late fee of ' + money(f)); }
    line.textContent = d > 0 && parts.length
      ? 'Late fee: ' + d + ' day' + (d === 1 ? '' : 's') + ' past due' + (isNaN(t) ? '' : ' (due ' + nice(t) + ')') + ', ' + parts.join(' plus ') + ' = ' + money(fee) + '. Total now due: ' + money(a + fee) + '.'
      : 'Enter the due date or days overdue to get a line for your invoice.';
  }

  function fromDates() {
    var a = parse(due.value), b = parse(asof.value);
    if (!isNaN(a) && !isNaN(b)) { days.value = Math.max(0, Math.round((b - a) / DAY)); }
    render();
  }
  function fromDays() {
    var b = parse(asof.value);
    if (!isNaN(b) && num(days) < 36500) { due.value = iso(b - Math.round(num(days)) * DAY); }
    render();
  }

  var now = new Date();
  asof.value = iso(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  fromDays();
  due.addEventListener('input', fromDates);
  asof.addEventListener('input', fromDates);
  days.addEventListener('input', fromDays);
  [amt, rate, flat].forEach(function (el) { el.addEventListener('input', render); });
  btn.addEventListener('click', function () {
    var ok = function () { btn.textContent = 'Copied!'; setTimeout(function () { btn.textContent = 'Copy line'; }, 1800); };
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(line.textContent).then(ok, function () {}); }
  });
})();
