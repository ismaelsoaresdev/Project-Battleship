class Gameboard {
  constructor() {
    this.resetBoard();
  }

  resetBoard() {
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

  canPlaceShip(ship, row, col, direction) {
    if (direction === 'horizontal') {
      if (col + ship.length > 10) return false;
      for (let i = 0; i < ship.length; i++) {
        if (this.board[row][col + i] !== null) return false;
      }
    } else if (direction === 'vertical') {
      if (row + ship.length > 10) return false;
      for (let i = 0; i < ship.length; i++) {
        if (this.board[row + i][col] !== null) return false;
      }
    }
    return true;
  }

  placeShip(ship, row, col, direction) {
    if (!this.canPlaceShip(ship, row, col, direction)) return false;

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
    return true;
  }

  placeShipRandomly(ship) {
    let placed = false;
    while (!placed) {
      const row = Math.floor(Math.random() * 10);
      const col = Math.floor(Math.random() * 10);
      const direction = Math.random() > 0.5 ? 'horizontal' : 'vertical';
      
      placed = this.placeShip(ship, row, col, direction);
    }
  }

  receiveAttack(row, col) {
    const target = this.board[row][col];
    
    if (target !== null && target !== 'hit' && target !== 'miss') {
      target.hit();
      this.board[row][col] = 'hit';
    } else if (target === null) {
      this.board[row][col] = 'miss';
      this.missedShots.push([row, col]);
    }
  }

  allShipsSunk() {
    if (this.ships.length === 0) return false;
    return this.ships.every(ship => ship.isSunk());
  }
}

export default Gameboard;