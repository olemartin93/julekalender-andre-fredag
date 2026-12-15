// Julekalenderen: alle 24 luker peker på hvert sitt rom, og lukene åpnes på riktig dag.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CALENDAR_YEAR, doors, layout, openDays } from '../site/js/calendar.js';
import { rooms } from '../site/js/gm.js';

test('24 luker, én per rom, i riktig rekkefølge', () => {
  assert.equal(doors.length, 24);
  assert.equal(rooms.length, 24);
  doors.forEach((d, i) => {
    assert.equal(d.day, i + 1);
    assert.equal(d.room, rooms[i].id);
    assert.ok(d.stars >= 1 && d.stars <= 4);
  });
  assert.deepEqual([...layout].sort((a, b) => a - b), doors.map((d) => d.day));
});

test('det er både lette, middels og vanskelige luker', () => {
  const count = (s) => doors.filter((d) => d.stars === s).length;
  assert.ok(count(1) >= 5 && count(2) >= 5 && count(3) + count(4) >= 5);
});

test('lukene åpnes én per dag i desember', () => {
  const at = (m, d, y = CALENDAR_YEAR) => openDays(new Date(y, m, d, 12));
  assert.equal(at(10, 30), 0);
  assert.equal(at(11, 1), 1);
  assert.equal(at(11, 15), 15);
  assert.equal(at(11, 24), 24);
  assert.equal(at(11, 31), 24);
  assert.equal(at(0, 5, CALENDAR_YEAR + 1), 24);
  assert.equal(at(11, 20, CALENDAR_YEAR - 1), 0);
});
