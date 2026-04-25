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