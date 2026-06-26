import Player from './Player.js';
import Ship from './Ship.js';

class GameController {
  constructor() {
    this.player1 = new Player('Player 1');
    this.computer = new Player('Computer');
    this.activePlayer = this.player1;
    this.isGameOver = false;
    this.isGameStarted = false;

    this.randomizePlayerShips();
    this.randomizeComputerShips();
  }

  getFleetConfigs() {
    return [
      { name: 'Carrier', length: 5 },
      { name: 'Battleship', length: 4 },
      { name: 'Cruiser', length: 3 },
      { name: 'Submarine', length: 3 },
      { name: 'Destroyer', length: 2 }
    ];
  }

  randomizePlayerShips() {
    this.player1.board.resetBoard();
    const configs = this.getFleetConfigs();
    configs.forEach(config => {
      const ship = new Ship(config.length);
      this.player1.board.placeShipRandomly(ship);
    });
  }

  randomizeComputerShips() {
    this.computer.board.resetBoard();
    const configs = this.getFleetConfigs();
    configs.forEach(config => {
      const ship = new Ship(config.length);
      this.computer.board.placeShipRandomly(ship);
    });
  }

  startGame() {
    this.isGameStarted = true;
  }

  switchTurn() {
    this.activePlayer = this.activePlayer === this.player1 ? this.computer : this.player1;
  }

  getEnemyPlayer() {
    return this.activePlayer === this.player1 ? this.computer : this.player1;
  }

  getPlayerBoard() {
    return this.player1.board;
  }

  getComputerBoard() {
    return this.computer.board;
  }

  playRound(row, col) {
    if (this.isGameOver || !this.isGameStarted) return null;

    const enemyPlayer = this.getEnemyPlayer();
    this.activePlayer.attack(enemyPlayer, row, col);

    if (enemyPlayer.board.allShipsSunk()) {
      this.isGameOver = true;
      return `${this.activePlayer.name} wins!`;
    }

    this.switchTurn();

    if (this.activePlayer === this.computer && !this.isGameOver) {
      const actualPlayer = this.getEnemyPlayer(); 
      this.activePlayer.randomAttack(actualPlayer);

      if (actualPlayer.board.allShipsSunk()) {
        this.isGameOver = true;
        return `${this.activePlayer.name} wins!`;
      }

      this.switchTurn();
    }

    return null;
  }
}

export default GameController;