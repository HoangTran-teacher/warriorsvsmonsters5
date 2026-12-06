/* words.js - game "Hiệp sĩ diệt quái" – Bài: Hoạt động & What did they do there? (quá khứ, go ➜ went).
   words: w = từ, e = emoji, vi = nghĩa. fills: câu chọn đáp án. tfills: câu gõ từ. mist: câu sai (i = vị trí từ sai, bắt đầu từ 0; fix = từ đúng). */
const AC = [
  { w: 'visit the old buildings', p: 'visited the old buildings', e: '🏛️', vi: 'thăm các tòa nhà cổ' }, { w: 'plant trees', p: 'planted trees', e: '🌳', vi: 'trồng cây' },
  { w: 'play games', p: 'played games', e: '🎮', vi: 'chơi trò chơi' }, { w: 'climb the mountain', p: 'climbed the mountain', e: '🧗', vi: 'leo núi' },
  { w: 'relax on the beach', p: 'relaxed on the beach', e: '🏖️', vi: 'thư giãn trên bãi biển' }, { w: 'go hiking', p: 'went hiking', e: '🥾', vi: 'đi bộ đường dài' },
  { w: 'go kayaking', p: 'went kayaking', e: '🛶', vi: 'chèo thuyền kayak' }
];
const DATA = {
  title: 'Hiệp sĩ diệt quái – Hoạt động',
  hint: 'Câu hỏi: What did they do there? – They ...',
  scramble: true,
  words: [...AC.map(o => ({ w: o.w, e: o.e, vi: o.vi })),
    { w: 'buildings', e: '🏛️', vi: 'những tòa nhà' }, { w: 'trees', e: '🌲', vi: 'những cái cây' }, { w: 'games', e: '🎲', vi: 'trò chơi' },
    { w: 'mountain', e: '⛰️', vi: 'ngọn núi' }, { w: 'beach', e: '🏝️', vi: 'bãi biển' }, { w: 'hiking', e: '🥾', vi: 'đi bộ đường dài' },
    { w: 'kayaking', e: '🛶', vi: 'chèo thuyền kayak' }, { w: 'went', e: '🚶', vi: 'đã đi (quá khứ của go)' }],
  pools: { acts: AC.map(o => o.p) },
  fills: [
    ...AC.map(o => ({ s: 'What did they do there? – They ___.', a: o.p, e: o.e, h: o.vi, p: 'acts' })),
    { s: 'What ___ they do there?', a: 'did', ops: ['did', 'do', 'does', 'went'] },
    { s: 'They ___ trees yesterday.', a: 'planted', ops: ['planted', 'plant', 'plants', 'planting'] },
    { s: 'We ___ games last weekend.', a: 'played', ops: ['played', 'play', 'plays', 'playing'] },
    { s: 'They ___ the mountain last summer.', a: 'climbed', ops: ['climbed', 'climb', 'climbs', 'climbing'] },
    { s: 'They ___ on the beach.', a: 'relaxed', ops: ['relaxed', 'relax', 'relaxs', 'relaxing'] },
    { s: 'She ___ hiking last summer.', a: 'went', ops: ['went', 'go', 'goed', 'goes'] },
    { s: 'They ___ kayaking yesterday.', a: 'went', ops: ['went', 'go', 'goed', 'going'] },
    { s: 'They visited the old ___.', a: 'buildings', ops: ['buildings', 'building', 'build', 'builds'] }
  ],
  tfills: [
    { s: 'What ___ they do there?', a: ['did'] }, { s: 'They ___ the old buildings.', a: ['visited'], h: '(visit ➜ quá khứ)' },
    { s: 'They ___ trees.', a: ['planted'], h: '(plant ➜ quá khứ)' }, { s: 'They ___ games.', a: ['played'], h: '(play ➜ quá khứ)' },
    { s: 'They ___ the mountain.', a: ['climbed'], h: '(climb ➜ quá khứ)' }, { s: 'They ___ on the beach.', a: ['relaxed'], h: '(relax ➜ quá khứ)' },
    { s: 'They ___ hiking.', a: ['went'], h: '(go ➜ quá khứ đặc biệt)' }, { s: 'They ___ kayaking.', a: ['went'], h: '(go ➜ quá khứ đặc biệt)' }
  ],
  mist: [
    { s: 'They visit the old buildings yesterday.', i: 1, fix: 'visited' }, { s: 'They plant trees last weekend.', i: 1, fix: 'planted' },
    { s: 'They playd games.', i: 1, fix: 'played' }, { s: 'They climb the mountain last summer.', i: 1, fix: 'climbed' },
    { s: 'They goed hiking.', i: 1, fix: 'went' }, { s: 'They go kayaking yesterday.', i: 1, fix: 'went' },
    { s: 'What did they did there?', i: 3, fix: 'do' }, { s: 'They relax on the beach last summer.', i: 1, fix: 'relaxed' },
    { s: 'What did they does there?', i: 3, fix: 'do' }
  ]
};
