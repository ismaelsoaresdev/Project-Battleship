import Gameboard from './Gameboard.js';

class Player {
  constructor(name) {
    this.name = name;
    this.board = new Gameboard();
    this.pastAttacks = [];
  }

  attack(enemyPlayer, row, col) {
    enemyPlayer.board.receiveAttack(row, col);
  }

  randomAttack(enemyPlayer) {
    let row, col;
    let alreadyAttacked = true;

    while (alreadyAttacked) {
      row = Math.floor(Math.random() * 10);
      col = Math.floor(Math.random() * 10);

      alreadyAttacked = this.pastAttacks.some(
        (attack) => attack[0] === row && attack[1] === col
      );
    }

    this.pastAttacks.push([row, col]);
    enemyPlayer.board.receiveAttack(row, col);
  }
}

export default Player;