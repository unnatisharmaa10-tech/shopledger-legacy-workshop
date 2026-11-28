const test = require('node:test');
const assert = require('node:assert/strict');
const inventory = require('../lib/inventory');

test('releasing a cancelled order restores stock and preserves reservations', function () {
  const products = [{ id: 17, stock: 8, reserved: 2 }];
  const orderItems = [{ id: 17, qty: 3 }];

  inventory.reserve(products, orderItems);
  assert.equal(products[0].stock, 5);

  inventory.release(products, orderItems);

  assert.equal(products[0].stock, 8);
  assert.equal(products[0].reserved, 2);
});
