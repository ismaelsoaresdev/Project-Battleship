import Gameboard from '../src/Gameboard.js';
import Ship from '../src/Ship.js';

test('should place a ship at specific coordinates horizontally', () => {
  const gameboard = new Gameboard();
  const ship = new Ship(3);

  gameboard.placeShip(ship, 0, 0, 'horizontal');

  expect(gameboard.getBoard()[0][0]).toBe(ship);
  expect(gameboard.getBoard()[0][1]).toBe(ship);
  expect(gameboard.getBoard()[0][2]).toBe(ship);
});

test('should place a ship at specific coordinates vertically', () => {
  const gameboard = new Gameboard();
  const ship = new Ship(2);

  gameboard.placeShip(ship, 2, 5, 'vertical');

  expect(gameboard.getBoard()[2][5]).toBe(ship);
  expect(gameboard.getBoard()[3][5]).toBe(ship);
});

test('should receive an attack and hit a ship', () => {
  const gameboard = new Gameboard();
  const ship = new Ship(3);
  
  gameboard.placeShip(ship, 0, 0, 'horizontal');
  gameboard.receiveAttack(0, 1);

  expect(ship.hits).toBe(1);
});

test('should record missed shots', () => {
  const gameboard = new Gameboard();
  
  gameboard.receiveAttack(0, 5);

  expect(gameboard.getMissedShots()).toContainEqual([0, 5]);
});

test('should report whether or not all ships have been sunk', () => {
  const gameboard = new Gameboard();
  const ship1 = new Ship(1);
  const ship2 = new Ship(2);

  gameboard.placeShip(ship1, 0, 0, 'horizontal');
  gameboard.placeShip(ship2, 1, 0, 'horizontal');

  expect(gameboard.allShipsSunk()).toBe(false);

  gameboard.receiveAttack(0, 0);
  expect(gameboard.allShipsSunk()).toBe(false);

  gameboard.receiveAttack(1, 0);
  gameboard.receiveAttack(1, 1);

  expect(gameboard.allShipsSunk()).toBe(true);
});