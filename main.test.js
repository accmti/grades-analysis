import test from 'node:test';
import assert from 'node:assert/strict';
import { grades, calculateAverage, findTopStudent, filterFailed, addLetterGrade } from './main.js';

test('Оценки из задания', () => {
  assert.equal(calculateAverage(grades), 77.6);
  assert.equal(findTopStudent(grades), 'Денис');
  assert.deepEqual(filterFailed(grades), ['Студент_X']);
  assert.deepEqual(addLetterGrade(structuredClone(grades)).map(x => x.letter), ['B','A','B','B','C']);
});
test('Проходной балл включается в зачёт', () => {
  const data = [{name:'А', score:59}, {name:'Б', score:60}];
  assert.deepEqual(filterFailed(data), ['А']);
  assert.deepEqual(filterFailed(data, 59), []);
  assert.deepEqual(filterFailed(data, 61), ['А','Б']);
});
test('Границы буквенных оценок', () => {
  const data = [74,75,89,90].map(score => ({score}));
  addLetterGrade(data);
  assert.deepEqual(data.map(x => x.letter), ['C','B','B','A']);
});
test('Пустой массив', () => {
  assert.equal(calculateAverage([]), null);
  assert.equal(findTopStudent([]), null);
  assert.deepEqual(filterFailed([]), []);
  assert.deepEqual(addLetterGrade([]), []);
});
test('При равном максимуме выбирается первый студент', () => {
  assert.equal(findTopStudent([{name:'А',score:90},{name:'Б',score:90}]), 'А');
});
