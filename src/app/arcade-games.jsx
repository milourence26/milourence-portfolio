"use client";

import { useEffect, useRef, useState } from "react";

const memorySymbols = ["✦", "◆", "●", "▲", "☾", "♥", "⚡", "✿"];

const winLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const sequencePads = [
  { id: 0, label: "Mint", tone: "mint" },
  { id: 1, label: "Amber", tone: "amber" },
  { id: 2, label: "Sky", tone: "sky" },
  { id: 3, label: "Coral", tone: "coral" },
];

const codeSnippets = [
  'const res = await fetch("/api/contact");',
  "SELECT name FROM students ORDER BY id;",
  'git commit -m "build full-stack app"',
  "const [open, setOpen] = useState(false);",
  "app.get('/health', (_, res) => res.ok);",
];

function makeDeck() {
  const deck = memorySymbols.flatMap((symbol, index) => [
    { id: `${index}-a`, symbol },
    { id: `${index}-b`, symbol },
  ]);

  for (let index = deck.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [deck[index], deck[swapIndex]] = [deck[swapIndex], deck[index]];
  }

  return deck;
}

function randomTarget() {
  return {
    left: 12 + Math.random() * 76,
    top: 14 + Math.random() * 72,
  };
}

function checkWinner(board) {
  for (const line of winLines) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line };
    }
  }
  if (board.every(Boolean)) return { winner: "draw", line: [] };
  return { winner: null, line: [] };
}

function chooseAiMove(board) {
  const empty = board
    .map((cell, index) => (cell ? -1 : index))
    .filter((index) => index >= 0);
  if (empty.length === 0) return -1;

  // Win if possible
  for (const idx of empty) {
    const next = [...board];
    next[idx] = "O";
    if (checkWinner(next).winner === "O") return idx;
  }
  // Block player win
  for (const idx of empty) {
    const next = [...board];
    next[idx] = "X";
    if (checkWinner(next).winner === "X") return idx;
  }
  // Take center or a corner, with slight variety so player can still outsmart it
  if (!board[4] && Math.random() > 0.25) return 4;
  const corners = [0, 2, 6, 8].filter((i) => !board[i]);
  if (corners.length > 0 && Math.random() > 0.25) {
    return corners[Math.floor(Math.random() * corners.length)];
  }
  return empty[Math.floor(Math.random() * empty.length)];
}

export default function ArcadeGames() {
  // 01: Memory Match
  const [cards, setCards] = useState(() =>
    memorySymbols.flatMap((symbol, index) => [
      { id: `${index}-a`, symbol },
      { id: `${index}-b`, symbol },
    ]),
  );
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const mismatchTimer = useRef(null);

  // 02: Reaction Test
  const [reactionPhase, setReactionPhase] = useState("idle");
  const [reactionTime, setReactionTime] = useState(null);
  const reactionTimer = useRef(null);
  const reactionStart = useRef(0);

  // 03: Target Tap
  const [tapActive, setTapActive] = useState(false);
  const [tapScore, setTapScore] = useState(0);
  const [tapSeconds, setTapSeconds] = useState(15);
  const [targetPosition, setTargetPosition] = useState({ left: 50, top: 50 });
  const tapEndAt = useRef(0);

  // 04: Tic-Tac-Toe (vs Bot / 2 Players)
  const [tttMode, setTttMode] = useState("bot"); // "bot" | "2p"
  const [tttBoard, setTttBoard] = useState(() => Array(9).fill(null));
  const [tttTurn, setTttTurn] = useState("X");
  const [tttXWins, setTttXWins] = useState(0);
  const [tttOWins, setTttOWins] = useState(0);
  const [tttDraws, setTttDraws] = useState(0);
  const [tttBusy, setTttBusy] = useState(false);
  const tttTimer = useRef(null);
  const tttResult = checkWinner(tttBoard);

  // 05: Sequence Recall
  const [seqList, setSeqList] = useState([]);
  const [seqInputIndex, setSeqInputIndex] = useState(0);
  const [seqLit, setSeqLit] = useState(null);
  const [seqStatus, setSeqStatus] = useState("idle"); // idle | showing | playing | over
  const [seqBest, setSeqBest] = useState(0);
  const seqTimers = useRef([]);

  // 06: Code Typing Sprint
  const [snippetIndex, setSnippetIndex] = useState(0);
  const [typedCode, setTypedCode] = useState("");
  const [typeStart, setTypeStart] = useState(null);
  const [typeWpm, setTypeWpm] = useState(0);
  const [typeDone, setTypeDone] = useState(false);

  const clearSeqTimers = () => {
    seqTimers.current.forEach((id) => window.clearTimeout(id));
    seqTimers.current = [];
  };

  useEffect(() => {
    setCards(makeDeck());
    return () => {
      window.clearTimeout(mismatchTimer.current);
      window.clearTimeout(reactionTimer.current);
      window.clearTimeout(tttTimer.current);
      clearSeqTimers();
    };
  }, []);

  useEffect(() => {
    if (!tapActive) return undefined;

    const updateTimer = () => {
      const seconds = Math.max(0, Math.ceil((tapEndAt.current - Date.now()) / 1000));
      setTapSeconds((current) => (current === seconds ? current : seconds));
      if (seconds === 0) setTapActive(false);
    };

    const interval = window.setInterval(updateTimer, 100);
    return () => window.clearInterval(interval);
  }, [tapActive]);

  // 01 Handlers
  function resetMemory() {
    window.clearTimeout(mismatchTimer.current);
    setCards(makeDeck());
    setFlipped([]);
    setMatched([]);
    setMoves(0);
  }

  function flipCard(index) {
    if (matched.includes(index) || flipped.includes(index) || flipped.length === 2) return;

    const nextFlipped = [...flipped, index];
    setFlipped(nextFlipped);
    if (nextFlipped.length !== 2) return;

    setMoves((current) => current + 1);
    if (cards[nextFlipped[0]].symbol === cards[nextFlipped[1]].symbol) {
      setMatched((current) => [...current, ...nextFlipped]);
      setFlipped([]);
      return;
    }

    mismatchTimer.current = window.setTimeout(() => setFlipped([]), 720);
  }

  // 02 Handlers
  function startReaction() {
    window.clearTimeout(reactionTimer.current);
    setReactionTime(null);
    setReactionPhase("waiting");
    reactionTimer.current = window.setTimeout(() => {
      reactionStart.current = performance.now();
      setReactionPhase("ready");
    }, 1500 + Math.random() * 1800);
  }

  function handleReaction() {
    if (reactionPhase === "waiting") {
      window.clearTimeout(reactionTimer.current);
      setReactionPhase("early");
    } else if (reactionPhase === "ready") {
      setReactionTime(Math.round(performance.now() - reactionStart.current));
      setReactionPhase("result");
    } else {
      startReaction();
    }
  }

  // 03 Handlers
  function startTapGame() {
    setTapScore(0);
    setTapSeconds(15);
    setTargetPosition(randomTarget());
    tapEndAt.current = Date.now() + 15000;
    setTapActive(true);
  }

  // 04 Handlers (Tic-Tac-Toe)
  function resetTtt() {
    window.clearTimeout(tttTimer.current);
    setTttBoard(Array(9).fill(null));
    setTttTurn("X");
    setTttBusy(false);
  }

  function switchTttMode(nextMode) {
    if (nextMode === tttMode) return;
    window.clearTimeout(tttTimer.current);
    setTttMode(nextMode);
    setTttBoard(Array(9).fill(null));
    setTttTurn("X");
    setTttXWins(0);
    setTttOWins(0);
    setTttDraws(0);
    setTttBusy(false);
  }

  function handleTttCell(index) {
    if (tttBoard[index] || tttResult.winner || tttBusy) return;

    const currentPlayer = tttMode === "bot" ? "X" : tttTurn;
    const afterMove = [...tttBoard];
    afterMove[index] = currentPlayer;
    setTttBoard(afterMove);

    const moveCheck = checkWinner(afterMove);
    if (moveCheck.winner === "X") {
      setTttXWins((w) => w + 1);
      return;
    }
    if (moveCheck.winner === "O") {
      setTttOWins((w) => w + 1);
      return;
    }
    if (moveCheck.winner === "draw") {
      setTttDraws((d) => d + 1);
      return;
    }

    if (tttMode === "2p") {
      setTttTurn(currentPlayer === "X" ? "O" : "X");
      return;
    }

    setTttBusy(true);
    tttTimer.current = window.setTimeout(() => {
      const aiIdx = chooseAiMove(afterMove);
      if (aiIdx >= 0) {
        const afterAi = [...afterMove];
        afterAi[aiIdx] = "O";
        setTttBoard(afterAi);
        const aiCheck = checkWinner(afterAi);
        if (aiCheck.winner === "O") setTttOWins((w) => w + 1);
        else if (aiCheck.winner === "draw") setTttDraws((d) => d + 1);
      }
      setTttBusy(false);
    }, 320);
  }

  // 05 Handlers (Sequence Recall)
  function playSequence(nextSeq) {
    clearSeqTimers();
    setSeqStatus("showing");
    setSeqLit(null);
    nextSeq.forEach((padId, step) => {
      const onTimer = window.setTimeout(() => setSeqLit(padId), step * 580 + 220);
      const offTimer = window.setTimeout(() => setSeqLit(null), step * 580 + 540);
      seqTimers.current.push(onTimer, offTimer);
    });
    const doneTimer = window.setTimeout(() => {
      setSeqLit(null);
      setSeqInputIndex(0);
      setSeqStatus("playing");
    }, nextSeq.length * 580 + 260);
    seqTimers.current.push(doneTimer);
  }

  function startSequence() {
    const first = [Math.floor(Math.random() * 4)];
    setSeqList(first);
    playSequence(first);
  }

  function handleSeqPad(padId) {
    if (seqStatus !== "playing") return;

    setSeqLit(padId);
    const flashOff = window.setTimeout(() => setSeqLit(null), 200);
    seqTimers.current.push(flashOff);

    if (padId !== seqList[seqInputIndex]) {
      setSeqStatus("over");
      return;
    }

    const nextIdx = seqInputIndex + 1;
    if (nextIdx === seqList.length) {
      const clearedLevel = seqList.length;
      setSeqBest((best) => Math.max(best, clearedLevel));
      const nextSeq = [...seqList, Math.floor(Math.random() * 4)];
      setSeqList(nextSeq);
      const pause = window.setTimeout(() => playSequence(nextSeq), 480);
      seqTimers.current.push(pause);
    } else {
      setSeqInputIndex(nextIdx);
    }
  }

  // 06 Handlers (Code Typing Sprint)
  const currentSnippet = codeSnippets[snippetIndex];
  const typedChars = typedCode.length;
  let correctChars = 0;
  for (let i = 0; i < typedChars; i += 1) {
    if (typedCode[i] === currentSnippet[i]) correctChars += 1;
  }
  const typeAccuracy =
    typedChars === 0 ? 100 : Math.round((correctChars / typedChars) * 100);

  function handleCodeChange(value) {
    if (typeDone) return;
    const now = performance.now();
    const start = typeStart ?? now;
    if (typeStart === null && value.length > 0) setTypeStart(now);
    setTypedCode(value);

    const elapsedMin = Math.max((now - start) / 60000, 1 / 60);
    setTypeWpm(Math.round(value.length / 5 / elapsedMin));

    if (value === currentSnippet) {
      setTypeDone(true);
    }
  }

  function nextSnippet(advance = true) {
    if (advance) {
      setSnippetIndex((i) => (i + 1) % codeSnippets.length);
    }
    setTypedCode("");
    setTypeStart(null);
    setTypeWpm(0);
    setTypeDone(false);
  }

  const reactionMessage = {
    idle: "Tap the panel to start.",
    waiting: "Wait for the mint signal…",
    ready: "Now! Tap as fast as you can.",
    early: "Too soon. Tap to try again.",
    result: `Your time: ${reactionTime} ms. Tap to go again.`,
  }[reactionPhase];

  const tttMessage =
    tttResult.winner === "X"
      ? tttMode === "bot"
        ? "You won! Great strategy."
        : "Player X wins! Tap Reset for a rematch."
      : tttResult.winner === "O"
        ? tttMode === "bot"
          ? "Bot took this round. Try again!"
          : "Player O wins! Tap Reset for a rematch."
        : tttResult.winner === "draw"
          ? "It’s a draw. Rematch?"
          : tttBusy
            ? "Bot is thinking…"
            : tttMode === "bot"
              ? "You play X. Tap any square."
              : `Player ${tttTurn}’s turn.`;

  const seqMessage = {
    idle: "Watch the pattern, then repeat it.",
    showing: `Watch closely — Level ${seqList.length}…`,
    playing: `Your turn (${seqInputIndex}/${seqList.length}).`,
    over: `Missed on Level ${seqList.length}. Tap Start to retry!`,
  }[seqStatus];

  return (
    <div className="arcade-grid">
      <article className="arcade-card">
        <div className="arcade-card-heading">
          <div>
            <p className="arcade-game-label">01 / MEMORY</p>
            <h3>Match the pairs</h3>
          </div>
          <button className="arcade-reset" type="button" onClick={resetMemory}>Reset</button>
        </div>
        <div className="arcade-scoreline">
          <span>Pairs <b>{matched.length / 2}</b> / 8</span>
          <span>Moves <b>{moves}</b></span>
        </div>
        <div className="memory-board" role="group" aria-label="Memory matching game">
          {cards.map((card, index) => {
            const isMatched = matched.includes(index);
            const isFlipped = flipped.includes(index) || isMatched;
            return (
              <button
                className={`memory-tile${isFlipped ? " is-flipped" : ""}${isMatched ? " is-matched" : ""}`}
                type="button"
                key={card.id}
                aria-label={`Card ${index + 1}${isFlipped ? `, ${card.symbol}` : ", hidden"}`}
                aria-pressed={isFlipped}
                onClick={() => flipCard(index)}
              >
                <span aria-hidden="true">{isFlipped ? card.symbol : "＋"}</span>
              </button>
            );
          })}
        </div>
        <p className="arcade-feedback" aria-live="polite">
          {matched.length === cards.length ? `All matched in ${moves} moves. Nice work!` : "Find all eight pairs."}
        </p>
      </article>

      <article className="arcade-card">
        <div className="arcade-card-heading">
          <div>
            <p className="arcade-game-label">02 / REFLEX</p>
            <h3>Reaction test</h3>
          </div>
          <span className="arcade-mini-mark" aria-hidden="true">
            <svg viewBox="0 0 20 20" fill="none">
              <path
                d="M4.5 15.5 15.25 4.75M6 4.75h9.25V14"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
        <p className="arcade-game-description">Wait for the color to change, then tap.</p>
        <button
          className={`reaction-pad phase-${reactionPhase}`}
          type="button"
          onClick={handleReaction}
          aria-label={reactionPhase === "ready" ? "Tap now to record your reaction time" : "Reaction test: tap to play"}
        >
          <span aria-hidden="true">{reactionPhase === "ready" ? "TAP" : reactionPhase === "waiting" ? "WAIT" : reactionPhase === "result" ? `${reactionTime} ms` : "START"}</span>
        </button>
        <p className="arcade-feedback" aria-live="polite">{reactionMessage}</p>
      </article>

      <article className="arcade-card">
        <div className="arcade-card-heading">
          <div>
            <p className="arcade-game-label">03 / QUICK PLAY</p>
            <h3>Target tap</h3>
          </div>
          <span className="arcade-mini-mark" aria-hidden="true">✦</span>
        </div>
        <div className="arcade-scoreline">
          <span>Hits <b>{tapScore}</b></span>
          <span>Time <b>{tapSeconds}s</b></span>
        </div>
        <div className={`tap-board${tapActive ? " is-active" : ""}`} role="group" aria-label="15-second target tap game">
          {tapActive ? (
            <button
              className="tap-target"
              type="button"
              style={{ left: `${targetPosition.left}%`, top: `${targetPosition.top}%` }}
              aria-label="Tap target"
              onClick={() => {
                setTapScore((current) => current + 1);
                setTargetPosition(randomTarget());
              }}
            >
              ✦
            </button>
          ) : (
            <p>{tapSeconds === 0 ? `Round over — ${tapScore} hits` : "Tap the target as many times as you can."}</p>
          )}
        </div>
        <button className="arcade-action" type="button" onClick={startTapGame} disabled={tapActive}>
          {tapActive ? "Game in progress" : tapSeconds === 0 ? "Play again" : "Start 15-second game"}
        </button>
      </article>

      <article className="arcade-card">
        <div className="arcade-card-heading">
          <div>
            <p className="arcade-game-label">04 / LOGIC</p>
            <h3>Tic-Tac-Toe</h3>
          </div>
          <button className="arcade-reset" type="button" onClick={resetTtt}>Reset</button>
        </div>
        <div className="arcade-mode-toggle" role="group" aria-label="Tic-Tac-Toe mode">
          <button
            type="button"
            className={tttMode === "bot" ? "is-active" : undefined}
            aria-pressed={tttMode === "bot"}
            onClick={() => switchTttMode("bot")}
          >
            vs Bot
          </button>
          <button
            type="button"
            className={tttMode === "2p" ? "is-active" : undefined}
            aria-pressed={tttMode === "2p"}
            onClick={() => switchTttMode("2p")}
          >
            2 Players
          </button>
        </div>
        <div className="arcade-scoreline">
          <span>{tttMode === "bot" ? "You" : "X"} <b>{tttXWins}</b></span>
          <span>{tttMode === "bot" ? "Bot" : "O"} <b>{tttOWins}</b></span>
          <span>Draws <b>{tttDraws}</b></span>
        </div>
        <div className="ttt-board" role="group" aria-label="Tic-Tac-Toe board">
          {tttBoard.map((cell, index) => {
            const isWinCell = tttResult.line.includes(index);
            return (
              <button
                key={index}
                type="button"
                className={`ttt-cell${cell === "X" ? " is-x" : cell === "O" ? " is-o" : ""}${isWinCell ? " is-win" : ""}`}
                aria-label={`Square ${index + 1}${cell ? `, ${cell}` : ", empty"}`}
                onClick={() => handleTttCell(index)}
                disabled={Boolean(cell || tttResult.winner || tttBusy)}
              >
                {cell || ""}
              </button>
            );
          })}
        </div>
        <p className="arcade-feedback" aria-live="polite">{tttMessage}</p>
      </article>

      <article className="arcade-card">
        <div className="arcade-card-heading">
          <div>
            <p className="arcade-game-label">05 / PATTERN</p>
            <h3>Sequence recall</h3>
          </div>
          <span className="arcade-mini-mark" aria-hidden="true">◆</span>
        </div>
        <div className="arcade-scoreline">
          <span>Level <b>{seqList.length}</b></span>
          <span>Best <b>{seqBest}</b></span>
        </div>
        <div className="seq-board" role="group" aria-label="Sequence recall pads">
          {sequencePads.map((pad) => (
            <button
              key={pad.id}
              type="button"
              className={`seq-pad tone-${pad.tone}${seqLit === pad.id ? " is-lit" : ""}`}
              aria-label={`${pad.label} pad`}
              disabled={seqStatus !== "playing"}
              onClick={() => handleSeqPad(pad.id)}
            />
          ))}
        </div>
        <button
          className="arcade-action"
          type="button"
          onClick={startSequence}
          disabled={seqStatus === "showing"}
        >
          {seqStatus === "idle"
            ? "Start sequence"
            : seqStatus === "over"
              ? "Try again"
              : seqStatus === "showing"
                ? "Watch pattern…"
                : "Restart sequence"}
        </button>
        <p className="arcade-feedback" aria-live="polite">{seqMessage}</p>
      </article>

      <article className="arcade-card">
        <div className="arcade-card-heading">
          <div>
            <p className="arcade-game-label">06 / SPEED</p>
            <h3>Code typing sprint</h3>
          </div>
          <button className="arcade-reset" type="button" onClick={() => nextSnippet(true)}>
            Next
          </button>
        </div>
        <div className="arcade-scoreline">
          <span>Speed <b>{typeWpm} WPM</b></span>
          <span>Accuracy <b>{typeAccuracy}%</b></span>
        </div>
        <div className="typing-target" aria-label="Code snippet to type">
          {currentSnippet.split("").map((char, index) => {
            let stateClass = "";
            if (index < typedCode.length) {
              stateClass = typedCode[index] === char ? "is-right" : "is-wrong";
            } else if (index === typedCode.length && !typeDone) {
              stateClass = "is-next";
            }
            return (
              <span key={index} className={stateClass}>
                {char}
              </span>
            );
          })}
        </div>
        <input
          className="typing-input"
          type="text"
          value={typedCode}
          onChange={(e) => handleCodeChange(e.target.value)}
          placeholder="Type the code line above…"
          aria-label="Type the displayed code snippet"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
        />
        <button
          className="arcade-action"
          type="button"
          onClick={() => nextSnippet(typeDone)}
        >
          {typeDone ? "Next snippet" : "Reset snippet"}
        </button>
        <p className="arcade-feedback" aria-live="polite">
          {typeDone
            ? `Completed at ${typeWpm} WPM (${typeAccuracy}% accuracy)!`
            : "Match every character including quotes."}
        </p>
      </article>
    </div>
  );
}
