import Ship from '../src/Ship.js';

test('should create a ship with correct length and initial values', () => {
  const myShip = new Ship(4);
  expect(myShip.length).toBe(4);
  expect(myShip.hits).toBe(0);
  expect(myShip.isSunk()).toBe(false);
});

test('should increment hits when hit() is called', () => {
  const myShip = new Ship(3);
  myShip.hit();
  expect(myShip.hits).toBe(1);
  myShip.hit();
  expect(myShip.hits).toBe(2);
});

test('should not be sunk initially or with fewer hits than length', () => {
  const myShip = new Ship(3);
  expect(myShip.isSunk()).toBe(false);
  myShip.hit();
  myShip.hit();
  expect(myShip.isSunk()).toBe(false);
});

test('should be sunk when hits equal length', () => {
  const myShip = new Ship(2);
  myShip.hit();
  myShip.hit();
  expect(myShip.isSunk()).toBe(true);
});