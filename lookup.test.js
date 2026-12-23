const test = require('node:test');
const assert = require('node:assert/strict');
const C = require('./core.js');
const L = require('./lookup.js');
const bible = require('./kjv.json');

test('topical index references resolve against the KJV text', () => {
  assert.equal(L.TOPICS.length, 12);
  const ids = new Set();
  L.TOPICS.forEach(topic => {
    assert.ok(topic.id && topic.title && topic.blurb && topic.key, topic.id);
    assert.ok(!ids.has(topic.id), 'duplicate topic ' + topic.id);
    ids.add(topic.id);
    assert.ok(topic.refs.length >= 6, topic.title + ' needs several verses');
    assert.ok(topic.refs.indexOf(topic.key) >= 0, topic.title + ' key verse must be in the topic list');
    const key = C.resolveRef(bible.books, topic.key);
    assert.ok(key, topic.title + ' unresolved key ' + topic.key);
    assert.ok(key.text.length > 10, topic.key);
    const seen = new Set();
    topic.refs.forEach(ref => {
      assert.ok(!seen.has(ref), topic.title + ' duplicate ' + ref);
      seen.add(ref);
      const r = C.resolveRef(bible.books, ref);
      assert.ok(r, topic.title + ' unresolved ' + ref);
      assert.ok(r.text.length > 10, ref);
      assert.equal(r.b >= 0 && r.c >= 1 && r.v >= 1, true);
    });
    assert.equal(L.topicById(topic.id).title, topic.title);
  });
  assert.equal(L.topicById('missing'), null);
});

test('quick concordance words appear in the KJV and search can filter by book', () => {
  const idx = C.buildSearchIndex(bible.books);
  L.QUICK_WORDS.forEach(word => {
    const res = C.search(idx, word, { limit: 5 });
    assert.ok(res.total > 0, word + ' should appear in the KJV');
    assert.ok(res.results[0].t.toLowerCase().indexOf(word.toLowerCase()) >= 0);
  });

  const strength = C.search(idx, 'strength', { limit: 20 });
  const faith = C.search(idx, 'faith', { limit: 20 });
  const shepherd = C.search(idx, 'shepherd', { limit: 20 });
  assert.ok(strength.total > 100);
  assert.ok(faith.total > 100);
  assert.ok(shepherd.total > 20);
  assert.ok(shepherd.results.some(e => e.b === 18 && e.c === 23 && e.v === 1));

  const ot = C.search(idx, 'faith', { scope: 'ot', limit: 50 });
  const nt = C.search(idx, 'faith', { scope: 'nt', limit: 50 });
  assert.ok(ot.total > 0 && nt.total > 0);
  assert.ok(ot.results.every(e => e.b < C.NT_START));
  assert.ok(nt.results.every(e => e.b >= C.NT_START));
  assert.equal(ot.total + nt.total, C.search(idx, 'faith').total);

  const john = bible.books.findIndex(b => b.name === 'John');
  const inJohn = C.search(idx, 'shepherd', { book: john, limit: 50 });
  assert.ok(inJohn.total > 0);
  assert.ok(inJohn.results.every(e => e.b === john));
  assert.ok(inJohn.results.some(e => e.c === 10));
});

test('A–Z concordance lists content words from the Bible text', () => {
  const idx = C.buildSearchIndex(bible.books);
  const words = C.buildWordConcordance(idx);
  assert.ok(words.length > 1000);
  const faith = words.find(x => x.w === 'faith');
  const shepherd = words.find(x => x.w === 'shepherd');
  assert.ok(faith && faith.n > 50);
  assert.ok(shepherd && shepherd.n > 10);
  assert.equal(words.some(x => x.w === 'the'), false);
  const fWords = C.concordanceByLetter(words, 'F');
  assert.ok(fWords.length > 10);
  assert.ok(fWords.every(x => x.w.charAt(0) === 'f'));
  assert.ok(fWords.some(x => x.w === 'faith'));
  const t0 = Date.now();
  C.search(idx, 'strength', { limit: 300 });
  assert.ok(Date.now() - t0 < 250, 'word search should stay fast');
});
