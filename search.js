// Company search engine — pure logic, works in browser and Node (for tests).
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CompanySearch = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var ALIASES = {
    name: ['company name', 'name', 'company', 'current name', 'companyname'],
    oldName: ['old name', 'previous name', 'former name', 'old company name', 'previous company name'],
    cin: ['cin', 'company number', 'company identification number', 'registration number', 'reg number', 'llpin', 'cin/llpin'],
    state: ['state', 'registered state', 'state of registration'],
    status: ['status', 'company status', 'active status'],
    incorporated: ['incorporation date', 'date of incorporation', 'incorporated', 'incorporation year'],
    type: ['company type', 'type', 'category', 'class'],
    roc: ['roc', 'registrar', 'registrar of companies', 'roc office'],
    city: ['city', 'registered city', 'district'],
    address: ['address', 'registered address', 'registered office address'],
    activity: ['activity', 'business activity', 'industry', 'main activity', 'nic'],
    capital: ['authorised capital', 'authorized capital', 'paid up capital', 'paid up capital inr', 'capital']
  };

  function parseCSV(text) {
    var rows = [], row = [], field = '', inQuotes = false, i, c, next;
    text = String(text || '').replace(/^\uFEFF/, '');
    for (i = 0; i < text.length; i++) {
      c = text[i]; next = text[i + 1];
      if (inQuotes) {
        if (c === '"' && next === '"') { field += '"'; i++; }
        else if (c === '"') inQuotes = false;
        else field += c;
      } else if (c === '"') inQuotes = true;
      else if (c === ',') { row.push(field); field = ''; }
      else if (c === '\n' || c === '\r') {
        if (c === '\r' && next === '\n') i++;
        row.push(field); field = '';
        if (row.length > 1 || row[0].trim() !== '') rows.push(row);
        row = [];
      } else field += c;
    }
    if (field !== '' || row.length) { row.push(field); if (row.length > 1 || row[0].trim() !== '') rows.push(row); }
    if (!rows.length) return [];
    var headers = rows[0].map(function (h) { return h.trim(); });
    var keyFor = {};
    headers.forEach(function (h, idx) {
      var low = h.toLowerCase().replace(/[_-]+/g, ' ').replace(/\s+/g, ' ');
      Object.keys(ALIASES).forEach(function (key) {
        if (ALIASES[key].indexOf(low) !== -1 && keyFor[key] === undefined) keyFor[key] = idx;
      });
    });
    if (keyFor.name === undefined) keyFor.name = 0;
    return rows.slice(1).filter(function (r) { return r.join('').trim() !== ''; }).map(function (r, i) {
      var rec = { _id: i, _raw: {} };
      headers.forEach(function (h, idx) { rec._raw[h] = (r[idx] || '').trim(); });
      Object.keys(ALIASES).forEach(function (key) {
        rec[key] = keyFor[key] !== undefined ? (r[keyFor[key]] || '').trim() : '';
      });
      return rec;
    });
  }

  var STOP = { private: 1, limited: 1, ltd: 1, pvt: 1, llp: 1, company: 1, co: 1, the: 1, and: 1, of: 1, india: 1 };
  function normalize(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim();
  }
  function tokens(s, dropStop) {
    var t = normalize(s).split(' ').filter(Boolean);
    return dropStop ? t.filter(function (w) { return !STOP[w]; }) : t;
  }
  function compact(s) { return normalize(s).replace(/ /g, ''); }

  // Damerau–Levenshtein (adjacent transposition costs 1 — common typing error).
  function distance(a, b) {
    var m = a.length, n = b.length, d = [], i, j, cost;
    if (!m) return n; if (!n) return m;
    for (i = 0; i <= m; i++) d.push([i]);
    for (j = 0; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) {
      cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + cost);
    }
    return d[m][n];
  }
  function similarity(a, b) {
    if (!a || !b) return 0;
    if (a === b) return 1;
    return 1 - distance(a, b) / Math.max(a.length, b.length);
  }
  // Loose phonetic key: folds common Indian-name spelling variants (ph/f, v/w, z/j, doubled letters).
  function phonetic(s) {
    return compact(s).replace(/ph/g, 'f').replace(/v/g, 'w').replace(/z/g, 'j')
      .replace(/ck/g, 'k').replace(/([a-z])\1+/g, '$1').replace(/[aeiou]/g, function (v, i) { return i === 0 ? v : ''; });
  }
  function isSubsequence(needle, hay) {
    var i = 0;
    for (var j = 0; j < hay.length && i < needle.length; j++) if (hay[j] === needle[i]) i++;
    return i === needle.length;
  }

  function tokenScore(qTok, fieldToks) {
    var best = 0;
    fieldToks.forEach(function (t) {
      var s = 0;
      if (t === qTok) s = 1;
      else if (t.indexOf(qTok) === 0 && qTok.length >= 2) s = 0.88;
      else if (qTok.indexOf(t) === 0 && t.length >= 3) s = 0.8;
      else {
        var sim = similarity(qTok, t);
        var allowed = qTok.length <= 3 ? 0.99 : qTok.length <= 5 ? 0.72 : 0.66;
        if (sim >= allowed) s = sim * 0.92;
        else if (phonetic(qTok) === phonetic(t) && qTok.length >= 3) s = 0.78;
        else if (qTok.length >= 3 && isSubsequence(qTok, t)) s = 0.55;
      }
      if (s > best) best = s;
    });
    return best;
  }

  function fieldScore(query, qToks, value) {
    if (!value) return 0;
    var fToks = tokens(value, true), allToks = tokens(value, false);
    if (!fToks.length) fToks = allToks;
    var useToks = qToks.filter(function (t) { return !STOP[t]; });
    if (!useToks.length) useToks = qToks;
    var sum = 0, weakest = 1;
    useToks.forEach(function (qt) {
      var s = tokenScore(qt, fToks);
      sum += s; if (s < weakest) weakest = s;
    });
    var avg = sum / useToks.length;
    var score = avg * 0.7 + weakest * 0.3;
    var cq = compact(query), cf = compact(value);
    if (cf === cq) score = 1.02;
    else if (cq.length >= 3 && cf.indexOf(cq) !== -1) score = Math.max(score, 0.93);
    else if (cq.length >= 4) score = Math.max(score, similarity(cq, cf) * 0.9);
    return score;
  }

  function search(records, query, filters) {
    filters = filters || {};
    query = String(query || '').slice(0, 120).trim();
    var pool = records.filter(function (r) {
      if (filters.state && r.state !== filters.state) return false;
      if (filters.status && r.status !== filters.status) return false;
      return true;
    });
    if (!query) return { results: [], total: pool.length, query: query };
    var qToks = tokens(query, false);
    if (compact(query).length < 2) return { results: [], total: 0, query: query, kind: 'short' };
    if (qToks.length && qToks.every(function (t) { return STOP[t]; }))
      return { results: [], total: 0, query: query, kind: 'generic' };
    var qCompact = compact(query).toUpperCase();
    var looksLikeCin = /^[A-Z0-9]{5,}$/.test(qCompact) && /\d/.test(qCompact);
    var scored = [];
    pool.forEach(function (r) {
      var nameS = fieldScore(query, qToks, r.name);
      var oldS = r.oldName ? fieldScore(query, qToks, r.oldName) : 0;
      var cinS = 0;
      if (r.cin) {
        var cin = compact(r.cin).toUpperCase();
        if (cin === qCompact) cinS = 1;
        else if (qCompact.length >= 4 && cin.indexOf(qCompact) !== -1) cinS = 0.95;
        else if (looksLikeCin && similarity(qCompact, cin) >= 0.85) cinS = similarity(qCompact, cin) * 0.9;
      }
      var best = Math.max(nameS, oldS, cinS);
      var reason = cinS >= nameS && cinS >= oldS && cinS > 0 ? (cinS >= 1 ? 'CIN exact match' : 'CIN match')
        : oldS > nameS ? 'Previous name' : nameS >= 1 ? 'Exact name match'
        : nameS >= 0.9 ? 'Company name' : 'Similar spelling';
      if (best >= 0.52) scored.push({ record: r, score: best, reason: reason, nameScore: nameS, oldScore: oldS, cinScore: cinS });
    });
    scored.sort(function (a, b) {
      return b.score - a.score || a.record.name.localeCompare(b.record.name);
    });
    var kind = qCompact.length < 2 ? 'short'
      : qToks.every(function (t) { return STOP[t]; }) ? 'generic'
      : looksLikeCin ? 'cin' : 'name';
    return { results: scored.slice(0, 50), total: scored.length, query: query, kind: kind };
  }

  function similar(records, record, limit) {
    var baseToks = tokens(record.name, true);
    return records.filter(function (r) { return r._id !== record._id; })
      .map(function (r) {
        var rt = tokens(r.name, true);
        var shared = baseToks.filter(function (w) { return rt.indexOf(w) !== -1; }).length;
        var score = shared / Math.max(baseToks.length, rt.length, 1);
        if (r.oldName && compact(r.oldName) === compact(record.name)) score = 1;
        return { record: r, score: score, namesake: compact(r.name) === compact(record.name) };
      })
      .filter(function (x) { return x.score >= 0.34; })
      .sort(function (a, b) { return b.score - a.score; })
      .slice(0, limit || 4);
  }

  function facet(records, key) {
    var counts = {};
    records.forEach(function (r) { if (r[key]) counts[r[key]] = (counts[r[key]] || 0) + 1; });
    return Object.keys(counts).sort().map(function (v) { return { value: v, count: counts[v] }; });
  }

  return { parseCSV: parseCSV, search: search, similar: similar, facet: facet,
           normalize: normalize, similarity: similarity, distance: distance };
});
