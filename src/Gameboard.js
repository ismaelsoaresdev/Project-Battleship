class Gameboard {
  constructor() {
    this.board = Array(10).fill(null).map(() => Array(10).fill(null));
    this.missedShots = [];
    this.ships = [];
  }

  getBoard() {
    return this.board;
  }

  getMissedShots() {
    return this.missedShots;
  }

  placeShip(ship, row, col, direction) {
    if (direction === 'horizontal') {
      for (let i = 0; i < ship.length; i++) {
        this.board[row][col + i] = ship;
      }
    } else if (direction === 'vertical') {
      for (let i = 0; i < ship.length; i++) {
        this.board[row + i][col] = ship;
      }
    }
    if (!this.ships.includes(ship)) {
      this.ships.push(ship);
    }
  }

  receiveAttack(row, col) {
    const target = this.board[row][col];
    
    if (target !== null) {
      target.hit();
    } else {
      this.missedShots.push([row, col]);
    }
  }

  allShipsSunk() {
    return this.ships.every(ship => ship.isSunk());
  }
}

export default Gameboard;