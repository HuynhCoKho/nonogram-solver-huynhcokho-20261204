import test from 'node:test';
import assert from 'node:assert/strict';
import { parsePuzzle, solvePuzzle, clueOf } from './main.ts';

const sample = `5 5
1 1
3
5
3
1 1
1 1 1
3
3
5
1
`;

test('parses dimensions and clues from the competition format', () => {
  const puzzle = parsePuzzle(sample);
  assert.equal(puzzle.width, 5);
  assert.equal(puzzle.height, 5);
  assert.deepEqual(puzzle.rows[0], [1, 1]);
  assert.deepEqual(puzzle.cols[4], [1]);
});

test('finds a valid grid and repeats deterministically', () => {
  const puzzle = parsePuzzle(sample);
  const first = solvePuzzle(puzzle);
  assert.ok(first, 'expected a solution');
  assert.deepEqual(first.map((row) => clueOf(row)), puzzle.rows);
  assert.deepEqual(Array.from({ length: puzzle.width }, (_, x) => clueOf(first.map((row) => row[x]))), puzzle.cols);
  assert.deepEqual(solvePuzzle(puzzle), first, 'solution must be deterministic');
});

test('handles a single filled cell and a single empty cell', () => {
  assert.deepEqual(solvePuzzle(parsePuzzle('1 1\n1\n1\n')), ['#']);
  assert.deepEqual(solvePuzzle(parsePuzzle('1 1\n0\n0\n')), ['.']);
});

test('rejects malformed clue counts and impossible line lengths', () => {
  assert.throws(() => parsePuzzle('2 2\n1\n1\n1\n'));
  assert.throws(() => parsePuzzle('2 1\n2 1\n1\n1\n'));
});
