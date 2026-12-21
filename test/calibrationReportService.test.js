import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildReportStandards,
  calculateReadingRows,
} from '../src/services/calibrationReportService.js';

const linkedPressureStandards = [
  {
    instrument: 'Digital Manometer',
    instrumentRef: { instrumentId: '477AV-00' },
    serial: '005TTW',
    reportNo: 'CAL/PR/03',
  },
  {
    instrument: 'Digital Manometer',
    instrumentRef: { instrumentId: '477AV-2' },
    serial: '005PWD',
    reportNo: 'CAL/PR/01',
  },
  {
    instrument: 'Digital Manometer',
    instrumentRef: { instrumentId: '477B-1' },
    serial: '014L56',
    reportNo: 'CAL/PR/02',
  },
];

const selectedModels = (rangeStart, rangeEnd, rangeUnit = 'INwC') =>
  buildReportStandards({
    name: 'Differential Pressure Gauge',
    rangeStart,
    rangeEnd,
    rangeUnit,
    standards: linkedPressureStandards,
  }).map((standard) => standard.model);

test('selects only 477AV-00 for the 0 to 4 INwC range', () => {
  assert.deepEqual(selectedModels('0', '4'), ['477AV-00']);
});

test('selects only 477AV-2 for the 0 to 40 INwC range', () => {
  assert.deepEqual(selectedModels('0', '40'), ['477AV-2']);
});

test('selects only 477B-1 for the -20 to +20 INwC range', () => {
  assert.deepEqual(selectedModels('-20', '+20'), ['477B-1']);
});

test('creates the mapped model snapshot when it is not linked yet', () => {
  const standards = buildReportStandards({
    name: 'Differential Pressure Gauge',
    rangeStart: '0',
    rangeEnd: '40',
    rangeUnit: 'in WC',
    standards: [],
  });

  assert.equal(standards.length, 1);
  assert.equal(standards[0].model, '477AV-2');
});

test('uses the down reading for both values at the final turnaround point', () => {
  const rows = calculateReadingRows(
    [
      { set: '0', up: '0.014', down: '0.012' },
      { set: '2.5', up: '2.51', down: '2.49' },
      { set: '5', up: '5.01', down: '4.99' },
      { set: '7.5', up: '7.51', down: '7.49' },
      { set: '10', up: '10.038', down: '10.026' },
    ],
    { rangeStart: '0', rangeEnd: '10', readingDigits: 2 },
    'gauge'
  );

  assert.equal(rows[0].up, '0.01');
  assert.equal(rows[0].down, '0.01');
  assert.equal(rows.at(-1).up, '10.03');
  assert.equal(rows.at(-1).down, '10.03');
});
