const config = require('../src/config');

test('config has expected keys', () => {
  expect(config).toHaveProperty('port');
  expect(config).toHaveProperty('twilio');
  expect(config).toHaveProperty('discord');
});
