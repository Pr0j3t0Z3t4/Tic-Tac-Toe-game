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

// Teste rápido para o Node:
const player1 = Player("Lucas", "X");
const player2 = Player("Camila", "O");

console.log(`${player1.getName()} joga com ${player1.getSign()}`);

// Teste rápido no final do arquivo:
Gameboard.setField(5, "X");
console.log(Gameboard.getBoard());

const gameController = (function() {
    // Instancia os jogadores
    const player1 = Player("Lucas", "X");
    const player2 = Player("Camila", "O");
    let activePlayer = player1;

    const switchPlayerTurn = () => {
        activePlayer = activePlayer === player1 ? player2 : player1;
    };

    const getActivePlayer = () => activePlayer;

    const checkWin = () => {
        const board = Gameboard.getBoard();
        // Array com todas as combinações de vitória (linhas, colunas e diagonais)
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
            console.log(Gameboard.getBoard());

            if (checkWin()) {
                console.log(`🏆 Fim de jogo! ${getActivePlayer().getName()} venceu!`);
                return;
            }

            if (!Gameboard.getBoard().includes("")) {
                console.log("🤝 Empate!");
                return;
            }

            switchPlayerTurn();
        } else {
            console.log("❌ Posição inválida! Tente de novo.");
        }
    };

    return { playRound, getActivePlayer };
})();