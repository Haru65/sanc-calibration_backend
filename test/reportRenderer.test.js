import assert from 'node:assert/strict';
import test from 'node:test';
import renderer from '../src/generated/reportRenderer.cjs';

const renderSerial = ({ instrumentName, sequence }) => {
  const html = renderer.renderCertificateHtml({
    invoice: { invoiceNumber: '26-27/1879', customer: {} },
    report: {
      id: 1,
      type: 'calibration',
      exportSequence: sequence,
      instrumentName,
      instrumentSerial: '96',
      readings: JSON.stringify({ rows: [] }),
      refStandards: '[]',
    },
    settings: {},
  });

  return html.match(/Serial Number<\/span><span class="cc-value">([^<]*)<\/span>/)?.[1]
}

test('formats differential pressure gauge CC serials', () => {
  assert.equal(renderSerial({ instrumentName: 'Differential Pressure Gauge', sequence: 1 }), 'DPG-1879/0001');
  assert.equal(renderSerial({ instrumentName: 'Differential Pressure Gages', sequence: 2 }), 'DPG-1879/0002');
});

test('formats differential pressure transmitter CC serials', () => {
  assert.equal(renderSerial({ instrumentName: 'Differential Pressure Transmitter', sequence: 10 }), 'DPT-1879/0010');
});

test('adds the range unit to a numeric resolution or least count', () => {
  const html = renderer.renderCertificateHtml({
    invoice: { invoiceNumber: '26-27/1879', customer: {} },
    report: {
      id: 1,
      type: 'calibration',
      exportSequence: 1,
      instrumentName: 'Differential Pressure Gauge',
      instrumentRange: '20 to 0.5 inWC',
      instrumentResolution: '1',
      readings: JSON.stringify({ rows: [] }),
      refStandards: '[]',
    },
    settings: {},
  });

  assert.match(html, /Resolution \/ Least Count<\/span><span class="cc-value">1 inWC<\/span>/);
});

test('rounds calibration readings and results to two decimal places', () => {
  const html = renderer.renderCertificateHtml({
    invoice: { invoiceNumber: '26-27/1879', customer: {} },
    report: {
      id: 1,
      type: 'calibration',
      exportSequence: 1,
      instrumentName: 'Pressure Gauge',
      instrumentRange: '0 to 10 bar',
      readings: JSON.stringify({
        tableType: 'gauge',
        unit: 'bar',
        rows: [
          { set: '0', up: '4.038', down: '4.038' },
          { set: '2.5', up: '2.51', down: '2.49' },
          { set: '5', up: '5.01', down: '4.99' },
          { set: '7.5', up: '7.51', down: '7.49' },
          { set: '10', up: '9.991', down: '9.997' },
        ],
      }),
      refStandards: '[]',
    },
    settings: {},
  });

  assert.doesNotMatch(html, /4\.038|9\.991|9\.997/);
  assert.match(html, />4\.04<\/td>/);
  assert.match(
    html,
    /<tr><td class="cc-num">5<\/td><td class="cc-num">10<\/td><td class="cc-num">10<\/td><td class="cc-num">10<\/td>/
  );
});
