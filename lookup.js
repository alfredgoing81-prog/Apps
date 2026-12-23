/* Concordance quick-picks and topical index. References only; verse text comes from the KJV data. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.BibleLookup = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Print-concordance favourites. Search still runs against the full KJV text.
  const QUICK_WORDS = [
    'Faith', 'Grace', 'Peace', 'Prayer', 'Strength', 'Forgiveness', 'Wisdom', 'Fear',
    'Hope', 'Love', 'Mercy', 'Joy', 'Salvation', 'Spirit', 'Trust', 'Healing', 'Provision'
  ];

  // Life and study topics, like the "where to turn" pages in a study Bible.
  const TOPICS = [
    {
      id: 'anxiety',
      title: 'Anxiety & Fear',
      blurb: 'When worry is loud, these verses point you back to God’s presence and peace.',
      key: 'Psalms 56:3',
      refs: ['Psalms 56:3', 'Isaiah 41:10', 'Philippians 4:6', 'Philippians 4:7', '2 Timothy 1:7', '1 Peter 5:7', 'John 14:27', 'Psalms 34:4', 'Matthew 6:34', 'Psalms 27:1']
    },
    {
      id: 'strength',
      title: 'Strength & Courage',
      blurb: 'Courage for the next step, drawn from God’s strength rather than your own.',
      key: 'Joshua 1:9',
      refs: ['Joshua 1:9', 'Deuteronomy 31:6', 'Isaiah 40:29', 'Isaiah 40:31', 'Psalms 27:1', 'Psalms 46:1', 'Philippians 4:13', '2 Corinthians 12:9', 'Ephesians 6:10']
    },
    {
      id: 'guidance',
      title: 'Guidance & Wisdom',
      blurb: 'When you need a clear path, ask for wisdom and let Scripture light the next step.',
      key: 'Proverbs 3:5-6',
      refs: ['Proverbs 3:5-6', 'Proverbs 16:9', 'Psalms 32:8', 'Psalms 119:105', 'James 1:5', 'Isaiah 30:21']
    },
    {
      id: 'forgiveness',
      title: 'Forgiveness & Grace',
      blurb: 'God forgives, cleanses, and teaches his people to forgive one another.',
      key: '1 John 1:9',
      refs: ['1 John 1:9', 'Ephesians 2:8-9', 'Psalms 103:12', 'Isaiah 1:18', 'Colossians 3:13', 'Ephesians 4:32', 'Romans 8:1']
    },
    {
      id: 'comfort',
      title: 'Hard Times & Comfort',
      blurb: 'God is near to the broken-hearted and a present help in trouble.',
      key: 'Psalms 46:1',
      refs: ['Psalms 46:1', 'Psalms 23:4', 'Psalms 34:18', 'Psalms 147:3', '2 Corinthians 1:3-4', 'Matthew 11:28', 'Romans 8:28', 'John 16:33', 'Revelation 21:4']
    },
    {
      id: 'family',
      title: 'Family & Children',
      blurb: 'Homes, parents, and children under God’s care and instruction.',
      key: 'Joshua 24:15',
      refs: ['Joshua 24:15', 'Deuteronomy 6:6', 'Deuteronomy 6:7', 'Psalms 127:3', 'Proverbs 22:6', 'Mark 10:14', 'Ephesians 6:1-4', 'Colossians 3:20', 'Colossians 3:21']
    },
    {
      id: 'gratitude',
      title: 'Gratitude & Praise',
      blurb: 'Give thanks in everything, and let praise be the language of the day.',
      key: '1 Thessalonians 5:18',
      refs: ['Psalms 95:1', 'Psalms 100:4', 'Psalms 103:1-2', 'Psalms 118:24', 'Psalms 150:6', '1 Thessalonians 5:18', 'Hebrews 13:15']
    },
    {
      id: 'peace',
      title: 'Peace & Rest',
      blurb: 'The peace Jesus gives, and rest for the heavy laden.',
      key: 'John 14:27',
      refs: ['Psalms 4:8', 'Psalms 29:11', 'Isaiah 26:3', 'Matthew 11:28-29', 'John 14:27', 'John 16:33', 'Philippians 4:6-7']
    },
    {
      id: 'temptation',
      title: 'Temptation & Standing Firm',
      blurb: 'God is faithful in temptation, and he gives a way to stand.',
      key: '1 Corinthians 10:13',
      refs: ['Matthew 26:41', '1 Corinthians 10:13', 'Galatians 5:1', 'Ephesians 6:11', 'Hebrews 4:15-16', 'James 4:7', '1 Peter 5:8-9']
    },
    {
      id: 'faith',
      title: 'Faith & Trust',
      blurb: 'Trust the Lord with all your heart, and walk by faith.',
      key: 'Hebrews 11:1',
      refs: ['Proverbs 3:5', 'Psalms 37:5', 'Isaiah 26:4', 'Mark 11:22', 'Romans 10:17', '2 Corinthians 5:7', 'Hebrews 11:1', 'Hebrews 11:6']
    },
    {
      id: 'provision',
      title: 'Provision & Work',
      blurb: 'God supplies true need, and ordinary work can be done as unto the Lord.',
      key: 'Philippians 4:19',
      refs: ['Psalms 23:1', 'Matthew 6:26', 'Matthew 6:31-33', 'Proverbs 16:3', '2 Corinthians 9:8', 'Philippians 4:19', 'Colossians 3:23']
    },
    {
      id: 'prayer',
      title: 'Prayer',
      blurb: 'Ask, seek, knock, and bring every care to God.',
      key: 'Philippians 4:6',
      refs: ['Psalms 145:18', 'Jeremiah 33:3', 'Matthew 6:6', 'Matthew 7:7', 'Matthew 21:22', 'Philippians 4:6', '1 Thessalonians 5:17', 'James 5:16', '1 John 5:14']
    }
  ];

  function topicById(id) {
    return TOPICS.find(t => t.id === id) || null;
  }

  return { QUICK_WORDS: QUICK_WORDS, TOPICS: TOPICS, topicById: topicById };
});
