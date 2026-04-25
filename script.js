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

// Teste rápido no final do arquivo:
Gameboard.setField(5, "X");
console.log(Gameboard.getBoard());