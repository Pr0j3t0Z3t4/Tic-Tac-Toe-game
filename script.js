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