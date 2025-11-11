   let scoreTime1 = 0;
    let scoreTime2 = 0;
    let gameStarted = false;
    let time1Name = "TIME 1"; 
    let time2Name = "TIME 2";

    // === Referências ao DOM ===
    const controlsDiv = document.getElementById("controls");
    const gameBoardDiv = document.getElementById("game-board");
    const startGameBtn = document.getElementById("startGame");
    const goalTime1Btn = document.getElementById("goalTime1");
    const goalTime2Btn = document.getElementById("goalTime2");
    const endGameBtn = document.getElementById("endGame");
    const resetGameBtn = document.getElementById("resetGame");
    const time1Input = document.getElementById("time1-nome");
    const time2Input = document.getElementById("time2-nome");
    const time1Display = document.getElementById("nome-time-1");
    const time2Display = document.getElementById("nome-time-2");
    const scoreDisplay = document.getElementById("score");
    const matchStatus = document.getElementById("match-status");
    const statusMessage = document.getElementById("status-message");
    const qrCodeContainer = document.getElementById("qr-code");

    // === Funções de Utilidade ===

    // Atualização de Placar
    function updateScoreDisplay() {
      scoreDisplay.textContent = `${scoreTime1}-${scoreTime2}`;
    }

    // Atualiza Nomes dos Times e Botões de Gol
    function updateTeamNames() {
      time1Name = time1Input.value.trim() || "TIME 1"; 
      time2Name = time2Input.value.trim() || "TIME 2";
      
      const upperTime1 = time1Name.toUpperCase();
      const upperTime2 = time2Name.toUpperCase();
      
      time1Display.textContent = upperTime1;
      time2Display.textContent = upperTime2;
      
      goalTime1Btn.textContent = `⚽ GOL para ${upperTime1} (+1)`;
      goalTime2Btn.textContent = `⚽ GOL para ${upperTime2} (+1)`;
    }

    // Exibe mensagens de status
    function showStatus(message, isImportant = false) {
      statusMessage.textContent = message;
      statusMessage.style.color = isImportant ? "#003cffff" : "#FFD700";
      statusMessage.style.fontWeight = isImportant ? "bold" : "normal";
    }

    // Habilita/Desabilita Controles durante o jogo
    function enableGameControls(enable) {
      goalTime1Btn.disabled = !enable;
      goalTime2Btn.disabled = !enable;
      endGameBtn.disabled = !enable;
      resetGameBtn.disabled = enable; 
    }

    // === Lógica Principal do Jogo ===

    function startGame() {
      if (gameStarted) return;
      
      updateTeamNames();
      
      scoreTime1 = 0;
      scoreTime2 = 0;
      updateScoreDisplay();
      gameStarted = true;
      
      controlsDiv.classList.add("hidden");
      gameBoardDiv.classList.remove("hidden");
      
      matchStatus.textContent = "🟢 PARTIDA INICIADA!";
      showStatus(`A batalha entre ${time1Name} e ${time2Name} começou! Boa sorte!`);
      
      enableGameControls(true); 
    }

    function registerGoal(teamNumber) {
      if (!gameStarted) return;
      
      const goalTime = new Date().toLocaleTimeString("pt-BR");
      const teamName = teamNumber === 1 ? time1Name : time2Name;
      
      if (teamNumber === 1) {
        scoreTime1++;
      } else {
        scoreTime2++;
      }
      
      updateScoreDisplay();
      showStatus(`🚨 GOL! ${teamName} marcou! (${goalTime})`, true);
    }

    function endGame() {
      if (!gameStarted) return;
      
      gameStarted = false;
      
      enableGameControls(false); 
      resetGameBtn.disabled = false; 

      let finalMessage;
      if (scoreTime1 > scoreTime2) {
        finalMessage = `👑 ${time1Name} é o CAMPEÃO! Placar final: ${scoreTime1} x ${scoreTime2}!`;
      } else if (scoreTime2 > scoreTime1) {
        finalMessage = `👑 ${time2Name} é o CAMPEÃO! Placar final: ${scoreTime1} x ${scoreTime2}!`;
      } else {
        finalMessage = `🤝 EMPATE! Placar final: ${scoreTime1} x ${scoreTime2}.`;
      }

      matchStatus.textContent = "🔴 PARTIDA FINALIZADA!";
      showStatus(finalMessage, true);
    }

    function resetGame() {
      gameBoardDiv.classList.add("hidden");
      controlsDiv.classList.remove("hidden");
      
      scoreTime1 = 0;
      scoreTime2 = 0;
      gameStarted = false;
      
      updateScoreDisplay();
      enableGameControls(false); 
      resetGameBtn.disabled = true;
      
      matchStatus.textContent = "Partida não iniciada.";
      showStatus("Pronto para configurar um novo torneio!");
      updateTeamNames(); 
    }

    // === Gerar QR Code ===
   function generateQRCode() {
  const qrCodeContainer = document.getElementById("qr-code");
  qrCodeContainer.innerHTML = ""; // limpa antes de adicionar

  // Cria a imagem do QR code local
  const qrImg = document.createElement("img");
  qrImg.src = "frame.png"; // usa a imagem que você enviou
  qrImg.alt = "QR Code para compartilhar o jogo";
  qrImg.style.width = "150px";
  qrImg.style.height = "150px";
  qrImg.style.borderRadius = "10px";
  qrImg.style.border = "2px solid #b64600";

  // Adiciona no container
  qrCodeContainer.appendChild(qrImg);
}


    // === Event Listeners ===

    startGameBtn.addEventListener("click", startGame);
    goalTime1Btn.addEventListener("click", () => registerGoal(1));
    goalTime2Btn.addEventListener("click", () => registerGoal(2));
    endGameBtn.addEventListener("click", endGame);
    resetGameBtn.addEventListener("click", resetGame);

    // Configuração Inicial ao carregar a página
    window.addEventListener("DOMContentLoaded", () => {
      updateTeamNames();
      updateScoreDisplay();
      enableGameControls(false);
      resetGameBtn.disabled = true;
      generateQRCode(); // Gerar o QR code quando a página carregar
    });