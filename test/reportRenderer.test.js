import assert from 'node:assert/strict';
import test from 'node:test';
import renderer from '../src/generated/reportRenderer.cjs';

test('uses the CC export sequence as the displayed test-instrument serial number', () => {
  const html = renderer.renderCertificateHtml({
    invoice: { invoiceNumber: '26-27/1953', customer: {} },
    report: {
      id: 1,
      type: 'calibration',
      exportSequence: 10,
      instrumentName: 'Differential Pressure Gauge',
      instrumentSerial: '96',
      readings: JSON.stringify({ rows: [] }),
      refStandards: '[]',
    },
    settings: {},
  });

  assert.match(html, /Serial Number<\/span><span class="cc-value">10<\/span>/);
  assert.doesNotMatch(html, /Serial Number<\/span><span class="cc-value">96<\/span>/);
});
