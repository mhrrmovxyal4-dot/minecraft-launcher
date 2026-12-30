
const GAME_URL = "https://eaglercraft.q13x.com/1.8.8_2/wasm/?retina=true&scale=0.8";

function startLauncher() {
    const input = document.getElementById("username");
    const username = input.value.trim();

    if (username === "") {
        alert("Zəhmət olmasa adını yaz!");
        return;
    }

    if (username.length > 16) {
        alert("Ad maksimum 16 simvol ola bilər!");
        return;
    }

    localStorage.setItem("minecraftUsername", username);

    document.getElementById("username-screen").classList.add("hidden");
    document.getElementById("launcher").classList.remove("hidden");
}

function startGame() {
    const username = localStorage.getItem("minecraftUsername");

    if (!username) {
        alert("Əvvəlcə adını yaz!");
        return;
    }

    document.getElementById("launcher").classList.add("hidden");
    document.getElementById("game-screen").classList.remove("hidden");

    document.getElementById("minecraft-frame").src = GAME_URL;
}

function exitGame() {
    document.getElementById("minecraft-frame").src = "about:blank";

    document.getElementById("game-screen").classList.add("hidden");
    document.getElementById("launcher").classList.remove("hidden");
}
