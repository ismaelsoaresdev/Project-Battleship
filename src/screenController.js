import GameController from './game.js';

export default function ScreenController() {
  const game = new GameController();
  
  const playerBoardDiv = document.getElementById('player-board');
  const computerBoardDiv = document.getElementById('computer-board');
  
  const controlsDiv = document.createElement('div');
  controlsDiv.id = 'controls';
  document.body.insertBefore(controlsDiv, document.getElementById('boards-container'));

  const infoDiv = document.createElement('div');
  infoDiv.id = 'info-message';
  infoDiv.style.margin = '15px 0';
  infoDiv.style.fontWeight = 'bold';
  infoDiv.style.fontSize = '1.2rem';
  document.body.insertBefore(infoDiv, document.getElementById('boards-container'));

  const setupControlButtons = () => {
    controlsDiv.innerHTML = '';
    
    if (!game.isGameStarted) {
      const randomizeBtn = document.createElement('button');
      randomizeBtn.textContent = 'Randomize My Ships';
      randomizeBtn.addEventListener('click', () => {
        game.randomizePlayerShips();
        renderBoards();
      });
      
      const startBtn = document.createElement('button');
      startBtn.textContent = 'Start Game';
      startBtn.style.marginLeft = '10px';
      startBtn.addEventListener('click', () => {
        game.startGame();
        infoDiv.textContent = 'Game started! Attack the Enemy Board.';
        setupControlButtons();
        renderBoards();
      });
      
      controlsDiv.appendChild(randomizeBtn);
      controlsDiv.appendChild(startBtn);
      infoDiv.textContent = 'Reposition your fleet or press Start Game.';
    } else {
      const restartBtn = document.createElement('button');
      restartBtn.textContent = 'Restart Game';
      restartBtn.addEventListener('click', () => {
        window.location.reload();
      });
      controlsDiv.appendChild(restartBtn);
    }
  };

  const renderBoards = () => {
    playerBoardDiv.innerHTML = '';
    computerBoardDiv.innerHTML = '';

    const playerBoardState = game.getPlayerBoard().getBoard(); 
    const computerBoardState = game.getComputerBoard().getBoard();
    
    const playerMissed = game.getPlayerBoard().getMissedShots();
    const computerMissed = game.getComputerBoard().getMissedShots();

    for (let i = 0; i < 10; i++) {
      for (let j = 0; j < 10; j++) {
        
        const pCell = document.createElement('div');
        pCell.classList.add('cell');
        
        if (playerBoardState[i][j] !== null && playerBoardState[i][j] !== 'hit' && playerBoardState[i][j] !== 'miss') {
          pCell.classList.add('ship');
        }
        if (playerBoardState[i][j] === 'hit') pCell.classList.add('hit');
        
        const isPlayerMiss = playerMissed.some(coord => coord[0] === i && coord[1] === j);
        if (isPlayerMiss) pCell.classList.add('miss');

        playerBoardDiv.appendChild(pCell);


        const cCell = document.createElement('div');
        cCell.classList.add('cell');
        cCell.dataset.row = i;
        cCell.dataset.col = j;

        if (game.isGameStarted) {
          if (computerBoardState[i][j] === 'hit') cCell.classList.add('hit');
          
          const isComputerMiss = computerMissed.some(coord => coord[0] === i && coord[1] === j);
          if (isComputerMiss) cCell.classList.add('miss');
          
          cCell.addEventListener('click', () => {
            if (game.isGameOver || computerBoardState[i][j] === 'hit' || isComputerMiss) return;

            const result = game.playRound(i, j); 
            renderBoards();

            if (result) {
              infoDiv.textContent = `Game Over! ${result}`;
            }
          });
        } else {
          cCell.style.cursor = 'not-allowed';
          cCell.style.opacity = '0.6';
        }

        computerBoardDiv.appendChild(cCell);
      }
    }
  };

  setupControlButtons();
  renderBoards();
}