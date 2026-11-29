const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const supportsHover = window.matchMedia("(hover: hover)").matches;

const roles = ["Web Developer", "Machine Learning", "Big Data Engineer"];
const typedEl = document.getElementById("typed-role");

if (typedEl) {
  if (reduceMotion) {
    typedEl.textContent = roles.join(" | ");
  } else {
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const tick = () => {
      const role = roles[roleIndex];
      typedEl.textContent = role.slice(0, charIndex);

      if (!deleting) {
        if (charIndex < role.length) {
          charIndex += 1;
          setTimeout(tick, 75);
        } else {
          deleting = true;
          setTimeout(tick, 1800);
        }
      } else if (charIndex > 0) {
        charIndex -= 1;
        setTimeout(tick, 35);
      } else {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(tick, 350);
      }
    };

    tick();
  }
}

if (!reduceMotion && supportsHover) {
  document.querySelectorAll(".bento-card, .project-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", event.clientX - rect.left + "px");
      card.style.setProperty("--spot-y", event.clientY - rect.top + "px");
    });
  });
}

const terminal = document.querySelector(".terminal");
const terminalForm = document.getElementById("terminal-form");
const terminalInput = document.getElementById("terminal-input");
const terminalOutput = document.getElementById("terminal-output");

if (terminal && terminalForm && terminalInput && terminalOutput) {
  const commandHistory = [];
  let historyIndex = 0;

  const printLine = (text, className) => {
    const line = document.createElement("p");
    line.textContent = text;
    if (className) line.classList.add(className);
    terminalOutput.appendChild(line);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  };

  const terminalCommands = {
    help: () => [
      "Perintah yang tersedia:",
      "  about     profil singkat",
      "  skills    tech stack",
      "  projects  daftar proyek",
      "  github    tautan GitHub",
      "  clear     bersihkan terminal"
    ],
    about: () => [
      "Mohamad Rifqi Afriza Fasha",
      "Mahasiswa Teknik Informatika UNIKOM.",
      "Fokus: Web Development, Machine Learning, Big Data."
    ],
    skills: () => [
      "PHP · MySQL · MariaDB · Python",
      "TensorFlow/CNN · Apache Hadoop · PySpark · Airflow · Linux"
    ],
    projects: () => [
      "1. Sistem Informasi Pengelolaan Jasa Las (PHP/MySQL)",
      "2. Klasifikasi Penyakit Daun Kopi (CNN)",
      "3. Pipeline ETL & Orkestrasi Big Data (Hadoop/PySpark/Airflow)",
      "4. Sistem Manajemen Data Mahasiswa db_kampus (PHP/MariaDB)"
    ],
    github: () => [
      "GitHub   : github.com/rifqimuhammad060-commits",
      "Username : rifqimuhammad060-commits"
    ]
  };

  terminalForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const raw = terminalInput.value.trim();
    if (!raw) return;

    printLine("rifqi@arcade:~$ " + raw, "terminal-cmd");
    commandHistory.push(raw);
    historyIndex = commandHistory.length;

    const command = raw.toLowerCase();

    if (command === "clear") {
      terminalOutput.innerHTML = "";
    } else if (terminalCommands[command]) {
      terminalCommands[command]().forEach((line) => printLine(line));
    } else {
      printLine("command not found: " + raw, "terminal-error");
      printLine('Ketik "help" untuk melihat daftar perintah.');
    }

    terminalInput.value = "";
  });

  terminalInput.addEventListener("keydown", (event) => {
    if (event.key === "ArrowUp") {
      if (historyIndex > 0) {
        historyIndex -= 1;
        terminalInput.value = commandHistory[historyIndex];
      }
      event.preventDefault();
    } else if (event.key === "ArrowDown") {
      if (historyIndex < commandHistory.length - 1) {
        historyIndex += 1;
        terminalInput.value = commandHistory[historyIndex];
      } else {
        historyIndex = commandHistory.length;
        terminalInput.value = "";
      }
      event.preventDefault();
    }
  });

  terminal.addEventListener("click", (event) => {
    if (window.getSelection().toString()) return;
    if (event.target.closest("a, button")) return;
    terminalInput.focus();
  });
}

const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
const projectCards = Array.from(document.querySelectorAll(".project-card"));
const cardTimers = new WeakMap();

const showCard = (card) => {
  const pending = cardTimers.get(card);
  if (pending) {
    clearTimeout(pending);
    cardTimers.delete(card);
  }

  const wasHidden = card.classList.contains("is-hidden");
  card.classList.remove("is-hiding", "is-hidden", "reveal", "is-visible");

  if (wasHidden) {
    card.classList.add("is-entering");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => card.classList.remove("is-entering"));
    });
  }
};

const hideCard = (card) => {
  const pending = cardTimers.get(card);
  if (pending) {
    clearTimeout(pending);
    cardTimers.delete(card);
  }

  if (card.classList.contains("is-hidden")) return;

  card.classList.remove("reveal", "is-visible");
  card.classList.add("is-hiding");
  cardTimers.set(
    card,
    setTimeout(() => {
      card.classList.add("is-hidden");
      card.classList.remove("is-hiding");
      cardTimers.delete(card);
    }, 260)
  );
};

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");

    const filter = button.dataset.filter;

    projectCards.forEach((card) => {
      const matches = filter === "all" || card.dataset.category === filter;

      if (matches) {
        showCard(card);
      } else {
        hideCard(card);
      }
    });
  });
});

const modal = document.getElementById("project-modal");
const modalTitle = document.getElementById("modal-title");
const modalCategory = document.getElementById("modal-category");
const modalDesc = document.getElementById("modal-desc");
const modalTags = document.getElementById("modal-tags");
const modalClose = modal ? modal.querySelector(".modal-close") : null;
const categoryLabels = {
  web: "Web Development",
  ai: "AI & Machine Learning",
  bigdata: "Big Data"
};

let lastFocusedElement = null;

const openProjectModal = (card) => {
  if (!modal) return;

  lastFocusedElement = document.activeElement;
  const title = card.querySelector("h3");
  const description = card.querySelector("p");

  modalTitle.textContent = title ? title.textContent : "Detail Proyek";
  modalCategory.textContent = categoryLabels[card.dataset.category] || "Proyek";
  modalDesc.textContent = card.dataset.detail || (description ? description.textContent : "");
  modalTags.replaceChildren();

  card.querySelectorAll(".project-tags li").forEach((tag) => {
    const item = document.createElement("li");
    item.textContent = tag.textContent;
    modalTags.appendChild(item);
  });

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");

  if (modalClose) modalClose.focus();
};

const closeProjectModal = () => {
  if (!modal || !modal.classList.contains("is-open")) return;

  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");

  if (lastFocusedElement) lastFocusedElement.focus();
};

if (modal) {
  modal.querySelectorAll("[data-close]").forEach((element) => {
    element.addEventListener("click", closeProjectModal);
  });

  modal.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;

    const focusables = modal.querySelectorAll("button, a[href]");
    if (!focusables.length) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeProjectModal();
  });
}

projectCards.forEach((card) => {
  card.addEventListener("click", (event) => {
    if (event.target.closest("a")) return;
    openProjectModal(card);
  });

  card.addEventListener("keydown", (event) => {
    if (event.target.closest("a")) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProjectModal(card);
    }
  });
});

const copyToClipboard = async (text) => {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
      console.warn("Clipboard API gagal, memakai fallback.");
    }
  }

  const helper = document.createElement("textarea");
  helper.value = text;
  helper.setAttribute("readonly", "");
  helper.style.position = "fixed";
  helper.style.top = "-1000px";
  document.body.appendChild(helper);
  helper.select();

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch (error) {
    copied = false;
  }

  helper.remove();
  return copied;
};

const copyStatus = document.getElementById("copy-status");

document.querySelectorAll(".copy-btn").forEach((button) => {
  button.addEventListener("click", async () => {
    const copied = await copyToClipboard(button.dataset.copy);

    if (!copied) {
      if (copyStatus) copyStatus.textContent = "Gagal menyalin. Silakan salin secara manual.";
      return;
    }

    const label = button.querySelector(".copy-label");
    button.classList.add("copied");
    label.textContent = "Tersalin!";
    if (copyStatus) copyStatus.textContent = button.dataset.label + " berhasil disalin.";

    setTimeout(() => {
      button.classList.remove("copied");
      label.textContent = button.dataset.label;
    }, 1600);
  });
});

const revealTargets = document.querySelectorAll(".bento-card, .project-card, .contact-panel");

if (!reduceMotion && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const target = entry.target;
        target.classList.add("is-visible");
        observer.unobserve(target);

        setTimeout(() => {
          target.classList.remove("reveal", "is-visible");
        }, 700);
      });
    },
    { threshold: 0.12 }
  );

  revealTargets.forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
  });
}

const gameCanvas = document.getElementById("gameCanvas");

if (gameCanvas && gameCanvas.getContext) {
  const ctx = gameCanvas.getContext("2d");
  const scoreEl = document.getElementById("gameScore");
  const highScoreEl = document.getElementById("gameHighScore");
  const startBtn = document.getElementById("gameStartBtn");
  const soundBtn = document.getElementById("soundToggle");
  const overlay = document.getElementById("gameOverlay");
  const overlayTitle = document.getElementById("gameOverlayTitle");
  const overlaySub = document.getElementById("gameOverlaySub");
  const W = gameCanvas.width;
  const H = gameCanvas.height;
  const groundY = 280;
  const highScoreKey = "rifqiBugJumperHighScore";
  const mutedKey = "rifqiBugJumperMuted";
  const obstacleTypes = [
    { label: "BUG", color: "#9b5de5" },
    { label: "404", color: "#fee440" },
    { label: "ERR", color: "#ff6b9d" }
  ];
  const itemTypes = [
    { label: "COFFEE", color: "#fee440", points: 75 },
    { label: "XP", color: "#00f5d4", points: 50 }
  ];

  let highScore = 0;
  try {
    highScore = Number(window.localStorage.getItem(highScoreKey)) || 0;

    if (!highScore) {
      highScore = Number(window.localStorage.getItem("rifqiCyberRunnerHighScore")) || 0;
      if (highScore) window.localStorage.setItem(highScoreKey, String(highScore));
    }
  } catch (error) {
    highScore = 0;
  }

  if (highScoreEl) highScoreEl.textContent = String(highScore);

  let soundMuted = false;
  try {
    soundMuted = window.localStorage.getItem(mutedKey) === "1";
  } catch (error) {
    soundMuted = false;
  }

  let audioCtx = null;

  const ensureAudio = () => {
    if (!audioCtx) {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return null;
      try {
        audioCtx = new AudioCtor();
      } catch (error) {
        return null;
      }
    }

    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }

    return audioCtx;
  };

  const tone = (frequency, duration, type, startOffset, volume) => {
    if (soundMuted) return;

    const audio = ensureAudio();
    if (!audio) return;

    const start = audio.currentTime + startOffset;
    const osc = audio.createOscillator();
    const gain = audio.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(start);
    osc.stop(start + duration + 0.03);
  };

  const playJump = () => {
    tone(320, 0.09, "square", 0, 0.06);
    tone(520, 0.1, "square", 0.06, 0.05);
  };

  const playPoint = () => {
    tone(880, 0.08, "triangle", 0, 0.07);
    tone(1320, 0.12, "triangle", 0.07, 0.06);
  };

  const playGameOver = () => {
    tone(300, 0.16, "sawtooth", 0, 0.06);
    tone(220, 0.18, "sawtooth", 0.14, 0.06);
    tone(140, 0.28, "sawtooth", 0.3, 0.07);
  };

  const playStart = () => {
    tone(440, 0.08, "square", 0, 0.05);
    tone(660, 0.1, "square", 0.08, 0.05);
  };

  const updateSoundButton = () => {
    if (!soundBtn) return;
    soundBtn.textContent = soundMuted ? "Sound: OFF" : "Sound: ON";
    soundBtn.setAttribute("aria-pressed", soundMuted ? "false" : "true");
  };

  updateSoundButton();

  if (soundBtn) {
    soundBtn.addEventListener("click", () => {
      soundMuted = !soundMuted;

      try {
        window.localStorage.setItem(mutedKey, soundMuted ? "1" : "0");
      } catch (error) {
        console.warn("Preferensi suara tidak dapat disimpan.");
      }

      updateSoundButton();

      if (!soundMuted) {
        playPoint();
      }
    });
  }

  const game = {
    mode: "idle",
    score: 0,
    speed: 6,
    spawnTimer: 70,
    itemTimer: 190,
    stars: [],
    obstacles: [],
    items: [],
    popups: [],
    rafId: 0,
    lastTime: 0,
    time: 0,
    player: { x: 90, y: groundY - 46, w: 36, h: 46, vy: 0, onGround: true }
  };

  let gameEngaged = false;

  for (let i = 0; i < 42; i += 1) {
    game.stars.push({
      x: Math.random() * W,
      y: Math.random() * (groundY - 50),
      size: Math.random() * 2 + 0.6,
      speed: Math.random() * 0.5 + 0.2
    });
  }

  let lastScoreShown = -1;

  const updateScore = () => {
    const value = Math.floor(game.score);
    if (value === lastScoreShown) return;
    lastScoreShown = value;
    if (scoreEl) scoreEl.textContent = String(value);
  };

  const setOverlay = (visible, title, subtitle) => {
    if (!overlay) return;
    overlay.classList.toggle("is-hidden", !visible);
    overlay.setAttribute("aria-hidden", visible ? "false" : "true");
    if (overlayTitle && title) overlayTitle.textContent = title;
    if (overlaySub && subtitle) overlaySub.textContent = subtitle;
  };

  const drawRoundRect = (x, y, width, height, radius) => {
    const r = Math.min(radius, width / 2, height / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + width, y, x + width, y + height, r);
    ctx.arcTo(x + width, y + height, x, y + height, r);
    ctx.arcTo(x, y + height, x, y, r);
    ctx.arcTo(x, y, x + width, y, r);
    ctx.closePath();
  };

  const drawScene = () => {
    ctx.clearRect(0, 0, W, H);

    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, "#0b1220");
    sky.addColorStop(1, "#05080f");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = "rgba(0, 245, 212, 0.07)";
    ctx.lineWidth = 1;
    const offset = (game.score * 6) % 48;
    for (let x = -48 + offset; x < W; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, groundY);
      ctx.stroke();
    }
    for (let y = 48; y < groundY; y += 48) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    game.stars.forEach((star) => {
      ctx.globalAlpha = 0.75;
      ctx.fillStyle = star.size > 1.6 ? "#fee440" : "#00f5d4";
      ctx.fillRect(star.x, star.y, star.size, star.size);
    });
    ctx.globalAlpha = 1;

    ctx.save();
    ctx.strokeStyle = "#00f5d4";
    ctx.lineWidth = 3;
    ctx.shadowColor = "#00f5d4";
    ctx.shadowBlur = 16;
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    ctx.lineTo(W, groundY);
    ctx.stroke();
    ctx.restore();

    game.obstacles.forEach((obstacle) => {
      ctx.save();
      ctx.shadowColor = obstacle.color;
      ctx.shadowBlur = 16;
      ctx.fillStyle = "rgba(9, 13, 22, 0.92)";
      drawRoundRect(obstacle.x, obstacle.y, obstacle.w, obstacle.h, 8);
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = obstacle.color;
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = obstacle.color;
      ctx.font = "700 13px 'Cascadia Code', Consolas, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(obstacle.label, obstacle.x + obstacle.w / 2, obstacle.y + obstacle.h / 2 + 1);
    });

    game.items.forEach((item) => {
      const bob = Math.sin((game.time + item.phase) * 0.12) * 4;

      ctx.save();
      ctx.shadowColor = item.color;
      ctx.shadowBlur = 16;
      ctx.fillStyle = "rgba(9, 13, 22, 0.92)";
      drawRoundRect(item.x, item.y + bob, item.w, item.h, 12);
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = item.color;
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = item.color;
      ctx.font = "700 12px 'Cascadia Code', Consolas, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(item.label, item.x + item.w / 2, item.y + bob + item.h / 2 + 1);
    });

    game.popups.forEach((popup) => {
      ctx.globalAlpha = Math.max(popup.life / popup.maxLife, 0);
      ctx.fillStyle = popup.color;
      ctx.font = "700 15px 'Cascadia Code', Consolas, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(popup.text, popup.x, popup.y);
    });
    ctx.globalAlpha = 1;

    const player = game.player;
    const running = game.mode === "running" && player.onGround;
    const legPhase = Math.sin(game.time * 0.45) > 0 ? 1 : 0;

    ctx.save();
    ctx.shadowColor = "#00f5d4";
    ctx.shadowBlur = 20;
    ctx.fillStyle = "#00f5d4";
    drawRoundRect(player.x, player.y, player.w, player.h, 8);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = "#9b5de5";
    ctx.fillRect(player.x + 6, player.y + 9, player.w - 12, 12);
    ctx.fillStyle = "#fee440";
    ctx.fillRect(player.x + 9, player.y + 12, 5, 5);
    ctx.fillRect(player.x + player.w - 14, player.y + 12, 5, 5);
    ctx.fillStyle = "rgba(5, 8, 15, 0.4)";
    ctx.fillRect(player.x + 10, player.y + 29, player.w - 20, 4);

    ctx.fillStyle = "#041018";
    if (running) {
      ctx.fillRect(player.x + 6, player.y + player.h - 10, 8, legPhase ? 10 : 6);
      ctx.fillRect(player.x + player.w - 14, player.y + player.h - 10, 8, legPhase ? 6 : 10);
    } else {
      ctx.fillRect(player.x + 6, player.y + player.h - 10, 8, 10);
      ctx.fillRect(player.x + player.w - 14, player.y + player.h - 10, 8, 10);
    }
  };

  const endGame = () => {
    game.mode = "over";
    cancelAnimationFrame(game.rafId);
    updateScore();
    playGameOver();

    const finalScore = Math.floor(game.score);

    if (finalScore > highScore) {
      highScore = finalScore;
      if (highScoreEl) highScoreEl.textContent = String(highScore);
      try {
        window.localStorage.setItem(highScoreKey, String(highScore));
      } catch (error) {
        console.warn("High score tidak dapat disimpan.");
      }
    }

    setOverlay(true, "GAME OVER", "Tekan Spasi untuk Main Lagi");
    drawScene();
  };

  const update = (dt) => {
    game.time += dt;
    game.score += dt * 0.12;
    game.speed = 6 + Math.min(game.score / 60, 7);
    game.spawnTimer -= dt;
    game.itemTimer -= dt;

    const player = game.player;
    player.vy += 0.7 * dt;
    player.y += player.vy * dt;

    if (player.y + player.h >= groundY) {
      player.y = groundY - player.h;
      player.vy = 0;
      player.onGround = true;
    } else {
      player.onGround = false;
    }

    if (game.spawnTimer <= 0) {
      const type = obstacleTypes[Math.floor(Math.random() * obstacleTypes.length)];
      const height = 42 + Math.random() * 14;

      game.obstacles.push({
        x: W + 24,
        y: groundY - height,
        w: 50,
        h: height,
        label: type.label,
        color: type.color,
        scored: false
      });

      game.spawnTimer = Math.max(48, 95 - game.score * 0.12) + Math.random() * 45;
    }

    if (game.itemTimer <= 0) {
      const type = itemTypes[Math.floor(Math.random() * itemTypes.length)];

      game.items.push({
        x: W + 30,
        y: groundY - (95 + Math.random() * 55),
        w: type.label === "COFFEE" ? 62 : 44,
        h: 24,
        label: type.label,
        color: type.color,
        points: type.points,
        phase: Math.random() * 20
      });

      game.itemTimer = 200 + Math.random() * 140;
    }

    game.obstacles.forEach((obstacle) => {
      obstacle.x -= game.speed * dt;

      if (!obstacle.scored && obstacle.x + obstacle.w < player.x) {
        obstacle.scored = true;
        game.score += 5;
      }
    });
    game.obstacles = game.obstacles.filter((obstacle) => obstacle.x + obstacle.w > -50);

    game.items.forEach((item) => {
      item.x -= game.speed * dt;
    });
    game.items = game.items.filter((item) => item.x + item.w > -50);

    game.popups.forEach((popup) => {
      popup.y -= 0.8 * dt;
      popup.life -= dt;
    });
    game.popups = game.popups.filter((popup) => popup.life > 0);

    game.stars.forEach((star) => {
      star.x -= star.speed * dt * (game.speed / 6);
      if (star.x < -4) {
        star.x = W + 4;
        star.y = Math.random() * (groundY - 50);
      }
    });

    const hit = game.obstacles.some((obstacle) => (
      player.x + 7 < obstacle.x + obstacle.w &&
      player.x + player.w - 7 > obstacle.x &&
      player.y + 5 < obstacle.y + obstacle.h &&
      player.y + player.h - 3 > obstacle.y
    ));

    if (hit) {
      endGame();
      return;
    }

    game.items = game.items.filter((item) => {
      const collected = (
        player.x + 4 < item.x + item.w &&
        player.x + player.w - 4 > item.x &&
        player.y + 4 < item.y + item.h &&
        player.y + player.h - 4 > item.y
      );

      if (!collected) return true;

      game.score += item.points;
      playPoint();
      game.popups.push({
        x: item.x + item.w / 2,
        y: item.y,
        text: "+" + item.points,
        color: item.color,
        life: 50,
        maxLife: 50
      });
      return false;
    });

    updateScore();
  };

  const loop = (timestamp) => {
    if (game.mode !== "running") return;

    const rawDt = game.lastTime ? (timestamp - game.lastTime) / 16.667 : 1;
    const dt = Math.min(rawDt, 2.5);
    game.lastTime = timestamp;

    update(dt);
    drawScene();

    if (game.mode === "running") {
      game.rafId = requestAnimationFrame(loop);
    }
  };

  const startGame = () => {
    cancelAnimationFrame(game.rafId);
    game.mode = "running";
    game.score = 0;
    game.speed = 6;
    game.spawnTimer = 70;
    game.itemTimer = 190;
    game.obstacles = [];
    game.items = [];
    game.popups = [];
    game.time = 0;
    game.lastTime = 0;
    game.player.y = groundY - game.player.h;
    game.player.vy = 0;
    game.player.onGround = true;
    gameEngaged = true;
    lastScoreShown = -1;
    updateScore();
    setOverlay(false);
    if (startBtn) startBtn.textContent = "Restart Game";
    ensureAudio();
    playStart();
    game.rafId = requestAnimationFrame(loop);
  };

  const jump = () => {
    if (game.mode !== "running") return;
    if (game.player.onGround) {
      game.player.vy = -12;
      game.player.onGround = false;
      playJump();
    }
  };

  const handleStageAction = () => {
    if (game.mode === "running") {
      jump();
    } else {
      startGame();
    }
  };

  const stage = document.querySelector(".canvas-wrap");

  if (stage) {
    stage.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      handleStageAction();
    });
  }

  if (startBtn) {
    startBtn.addEventListener("click", startGame);
  }

  window.addEventListener("keydown", (event) => {
    if (event.key !== " " && event.key !== "ArrowUp") return;

    const target = event.target;
    if (target instanceof HTMLElement && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
      return;
    }

    if (target instanceof HTMLElement && target.closest(".agent-dock")) {
      return;
    }

    if (game.mode === "running") {
      event.preventDefault();
      jump();
      return;
    }

    if (event.key === " " && game.mode === "over" && gameEngaged) {
      if (target instanceof HTMLElement && target.tagName === "BUTTON" && target !== startBtn) return;
      event.preventDefault();
      startGame();
    }
  });

  drawScene();
}

const agentFigure = document.getElementById("agentFigure");
const agentBubble = document.getElementById("agentBubble");
const agentMessage = document.getElementById("agentMessage");
const agentMinimize = document.getElementById("agentMinimize");
const agentCopyEmail = document.getElementById("agentCopyEmail");
const agentCopyStatus = document.getElementById("agentCopyStatus");
const agentPhoto = document.getElementById("agentPhoto");

if (agentFigure && agentBubble && agentMessage) {
  const agentSvg = agentFigure.querySelector(".agent-svg");
  const agentGreeting = "Halo, Player One! Aku Agent_Rifqi, guide virtual kamu. Mau lanjut main, cek quest, atau simpan email kontak?";
  const agentDefaultLabel = "📧 SALIN EMAIL";
  let agentTypingTimer = null;
  let agentHappyTimer = null;

  const agentShowHappy = () => {
    window.clearTimeout(agentHappyTimer);
    agentFigure.classList.add("is-happy");
    agentHappyTimer = window.setTimeout(() => {
      agentFigure.classList.remove("is-happy");
    }, 3200);
  };

  const agentType = (text) => {
    window.clearInterval(agentTypingTimer);

    if (reduceMotion) {
      agentMessage.textContent = text;
      agentFigure.classList.remove("is-talking");
      return;
    }

    agentMessage.textContent = "";
    agentFigure.classList.add("is-talking");
    let index = 0;

    agentTypingTimer = window.setInterval(() => {
      agentMessage.textContent += text.charAt(index);
      index += 1;

      if (index >= text.length) {
        window.clearInterval(agentTypingTimer);
        agentTypingTimer = null;
        agentFigure.classList.remove("is-talking");
      }
    }, 26);
  };

  const agentOpen = () => {
    agentBubble.classList.add("is-open");
    agentBubble.setAttribute("aria-hidden", "false");
    agentFigure.setAttribute("aria-expanded", "true");
    if (agentCopyStatus) {
      agentCopyStatus.textContent = "";
      agentCopyStatus.classList.remove("is-error");
    }
    agentShowHappy();
    agentType(agentGreeting);
  };

  const agentClose = () => {
    const hadFocus = agentBubble.contains(document.activeElement);
    agentBubble.classList.remove("is-open");
    agentBubble.setAttribute("aria-hidden", "true");
    agentFigure.classList.remove("is-happy", "is-talking");
    agentFigure.setAttribute("aria-expanded", "false");
    window.clearInterval(agentTypingTimer);
    window.clearTimeout(agentHappyTimer);
    agentTypingTimer = null;
    agentHappyTimer = null;
    if (agentCopyEmail) agentCopyEmail.textContent = agentDefaultLabel;
    if (hadFocus) agentFigure.focus({ preventScroll: true });
  };

  agentFigure.addEventListener("click", agentOpen);

  if (agentMinimize) {
    agentMinimize.addEventListener("click", agentClose);
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && agentBubble.classList.contains("is-open")) {
      agentClose();
    }
  });

  agentBubble.querySelectorAll("[data-agent-link]").forEach((link) => {
    link.addEventListener("click", () => {
      window.setTimeout(agentClose, 120);
    });
  });

  if (agentCopyEmail) {
    agentCopyEmail.addEventListener("click", async () => {
      const copied = await copyToClipboard(agentCopyEmail.dataset.email);

      if (copied) {
        agentCopyEmail.textContent = "✅ EMAIL TERSALIN";
        if (agentCopyStatus) {
          agentCopyStatus.classList.remove("is-error");
          agentCopyStatus.textContent = "powerdaragon@gmail.com siap di-paste.";
        }
        agentShowHappy();
        agentType("Email tersalin. Sampai jumpa di inbox, Player One!");
      } else {
        agentCopyEmail.textContent = "❌ GAGAL MENYALIN";
        if (agentCopyStatus) {
          agentCopyStatus.classList.add("is-error");
          agentCopyStatus.textContent = "Clipboard diblokir. Salin manual: powerdaragon@gmail.com";
        }
      }

      window.setTimeout(() => {
        agentCopyEmail.textContent = agentDefaultLabel;
      }, 2800);
    });
  }

  if (!reduceMotion) {
    const agentBlinkOnce = () => {
      if (agentFigure.classList.contains("is-happy")) return;
      agentFigure.classList.add("is-blinking");
      window.setTimeout(() => agentFigure.classList.remove("is-blinking"), 130);
    };

    const agentScheduleBlink = () => {
      window.setTimeout(() => {
        agentBlinkOnce();

        if (Math.random() < 0.3) {
          window.setTimeout(agentBlinkOnce, 240);
        }

        agentScheduleBlink();
      }, 3000 + Math.random() * 2000);
    };

    agentScheduleBlink();
  }

  if (supportsHover && !reduceMotion) {
    const agentTrack = (event) => {
      const x = Math.max(-1, Math.min(1, (event.clientX / window.innerWidth) * 2 - 1));
      const y = Math.max(-1, Math.min(1, (event.clientY / window.innerHeight) * 2 - 1));
      agentFigure.style.setProperty("--look-x", x.toFixed(3));
      agentFigure.style.setProperty("--look-y", y.toFixed(3));
    };

    window.addEventListener("pointermove", agentTrack, { passive: true });
    window.addEventListener("blur", () => {
      agentFigure.style.setProperty("--look-x", "0");
      agentFigure.style.setProperty("--look-y", "0");
    });
  }

  if (agentPhoto && agentSvg) {
    const agentProbe = new Image();
    agentProbe.addEventListener("load", () => {
      agentPhoto.src = "agent.png";
      agentPhoto.hidden = false;
      agentSvg.hidden = true;
      agentFigure.classList.add("has-photo");
    });
    agentProbe.src = "agent.png";
  }
}
