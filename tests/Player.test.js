import Player from '../src/Player.js';
import Gameboard from '../src/Gameboard.js';

test('player should be able to attack enemy gameboard', () => {
  const player = new Player('Real Player');
  const enemyBoard = new Gameboard();

  
  player.attack(enemyBoard, 2, 3);

  
  expect(enemyBoard.getMissedShots()).toContainEqual([2, 3]);
});

test('computer player should make a unique random attack', () => {
  const computer = new Player('Computer');
  const enemyBoard = new Gameboard();


  computer.randomAttack(enemyBoard);

 
  expect(enemyBoard.getMissedShots().length).toBe(1);
});