const Gameboard = (function() {
    let board = ["", "", "", "", "", "", "", "", ""];

    const getBoard = () => board;

    const setField = (index, sign) => {
        // Verifica se o index é válido e se o campo está vazio
        if (index >= 0 && index < board.length && board[index] === "") {
            board[index] = sign;
            return true;
        }
        return false;
    };

    const resetBoard = () => {
        for (let i = 0; i < board.length; i++) {
            board[i] = "";
        }
    };

    return { getBoard, setField, resetBoard };
})();

const Player = (name, sign) => {
    const getName = () => name;
    const getSign = () => sign;

    return { getName, getSign };
};

const gameController = (function() {
    const player1 = Player("Lucas", "X");
    const player2 = Player("Camila", "O");
    let activePlayer = player1;

    const switchPlayerTurn = () => {
        activePlayer = activePlayer === player1 ? player2 : player1;
    };

    const getActivePlayer = () => activePlayer;

    const checkWin = () => {
        const board = Gameboard.getBoard();
        const winConditions = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], 
            [0, 3, 6], [1, 4, 7], [2, 5, 8], 
            [0, 4, 8], [2, 4, 6]             
        ];

        return winConditions.some(combo => 
            combo.every(index => board[index] === activePlayer.getSign())
        );
    };

    const playRound = (index) => {
        if (Gameboard.setField(index, getActivePlayer().getSign())) {
            console.log(`${getActivePlayer().getName()} marcou a posição ${index}`);
            
            if (checkWin()) {
                console.log(`🏆 Fim de jogo! ${getActivePlayer().getName()} venceu!`);
                return;
            }

            if (!Gameboard.getBoard().includes("")) {
                console.log("🤝 Empate!");
                return;
            }

            switchPlayerTurn();
        }
    };

    return { playRound, getActivePlayer };
})();

const displayController = (function() {
    const boardDiv = document.getElementById("board");

    const render = () => {
        // Limpa o tabuleiro antes de renderizar
        boardDiv.innerHTML = ""; 
        const board = Gameboard.getBoard();

        board.forEach((mark, index) => {
            const cellBtn = document.createElement("div");
            cellBtn.classList.add("cell");
            cellBtn.textContent = mark;
            
            // Adiciona o evento de clique
            cellBtn.addEventListener("click", () => {
                gameController.playRound(index);
                render(); // Atualiza a tela após a jogada
            });

            boardDiv.appendChild(cellBtn);
        });
    };

    return { render };
})();

// Chama a função para desenhar o tabuleiro inicial
displayController.render();