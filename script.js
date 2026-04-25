const Gameboard = (() => {
    let board = ["", "", "", "", "", "", "", "", ""];
    return {
        get: () => board,
        set: (i, s) => { if(board[i] === "") { board[i] = s; return true; } return false; },
        reset: () => board = board.map(() => "")
    };
})();

const gameController = (() => {
    let p1, p2, active, gameOver = false;
    let s1 = 0, s2 = 0;

    const init = (n1, n2) => {
        p1 = { name: n1 || "Jogador 1", sign: "X" };
        p2 = { name: n2 || "Jogador 2", sign: "O" };
        active = p1;
        gameOver = false;
        Gameboard.reset();
    };

    const checkWin = () => {
        const b = Gameboard.get();
        const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
        return wins.some(c => c.every(i => b[i] === active.sign));
    };

    const play = (i) => {
        if (gameOver || !Gameboard.set(i, active.sign)) return null;
        if (checkWin()) {
            gameOver = true;
            active === p1 ? s1++ : s2++;
            return "win";
        }
        if (!Gameboard.get().includes("")) return "tie";
        active = (active === p1) ? p2 : p1;
        return "continue";
    };

    return {
        init, play,
        getActive: () => active,
        getScores: () => ({ s1, s2 }),
        resetScores: () => { s1 = 0; s2 = 0; },
        nextRound: () => { Gameboard.reset(); gameOver = false; active = p1; }
    };
})();

const displayController = (() => {
    const render = () => {
        const boardDiv = document.getElementById("board");
        boardDiv.innerHTML = "";
        Gameboard.get().forEach((mark, i) => {
            const cell = document.createElement("div");
            cell.className = "cell";
            cell.textContent = mark;
            cell.onclick = () => {
                const res = gameController.play(i);
                if(res) {
                    render();
                    const msg = document.getElementById("message");
                    if(res === "win") {
                        msg.innerHTML = `<span style="color:#fff">🏆 ${gameController.getActive().name} Venceu!</span>`;
                        updateScores();
                    } else if(res === "tie") msg.textContent = "🤝 Empate!";
                    else msg.textContent = `Vez de: ${gameController.getActive().name}`;
                }
            };
            boardDiv.appendChild(cell);
        });
    };

    const updateScores = () => {
        const s = gameController.getScores();
        document.getElementById("score1").textContent = s.s1;
        document.getElementById("score2").textContent = s.s2;
    };

    return { render, updateScores };
})();

// EVENTOS
document.getElementById("start-btn").onclick = () => {
    const n1 = document.getElementById("name1").value;
    const n2 = document.getElementById("name2").value;
    gameController.init(n1, n2);
    document.getElementById("display-name1").textContent = n1 || "J1";
    document.getElementById("display-name2").textContent = n2 || "J2";
    document.getElementById("setup-box").style.display = "none";
    document.getElementById("game-area").style.display = "block";
    document.getElementById("message").textContent = `Vez de: ${gameController.getActive().name}`;
    displayController.updateScores();
    displayController.render();
};

document.getElementById("next-round").onclick = () => {
    gameController.nextRound();
    document.getElementById("message").textContent = `Vez de: ${gameController.getActive().name}`;
    displayController.render();
};

document.getElementById("full-reset").onclick = () => {
    gameController.resetScores();
    document.getElementById("game-area").style.display = "none";
    document.getElementById("setup-box").style.display = "block";
    document.getElementById("name1").value = "";
    document.getElementById("name2").value = "";
};