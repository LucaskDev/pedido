
const question = document.querySelector(".question");
const gif = document.querySelector(".gif");
const yesBtn = document.querySelector(".yes-btn");
const noBtn = document.querySelector(".no-btn");

// CONFIGURAÇÃO DA MÚSICA 🎶
const musica = new Audio("musica.mp3");

musica.volume = 0.7;
musica.loop = true;

let etapa = 1;

// BOTÃO SIM 💗
yesBtn.addEventListener("click", () => {

    if (etapa === 1) {

        question.innerHTML =
            "Sei que é cedo, mas... quer namorar comigo? 😳💗";

        gif.src = "second.gif";

        yesBtn.innerHTML = "SIM!";

        etapa = 2;

    } 
    
    else if (etapa === 2) {

        question.innerHTML =
            "Agora você é oficialmente minha namorada! 😉😏💖";

        gif.src = "third.gif";

        yesBtn.style.display = "none";
        noBtn.style.display = "none";

        // COMEÇA A CHUVA DE CORAÇÕES
        chuvaDeCoracoes();

        // COMEÇA A MÚSICA
        musica.currentTime = 0;

        musica.play().catch(erro => {
            console.log("Não foi possível iniciar a música:", erro);
        });

        etapa = 3;
    }

});


// BOTÃO NÃO FUGINDO 😂
noBtn.addEventListener("mouseenter", () => {

    const largura = window.innerWidth - noBtn.offsetWidth;
    const altura = window.innerHeight - noBtn.offsetHeight;

    const randomX =
        Math.random() * Math.max(0, largura);

    const randomY =
        Math.random() * Math.max(0, altura);

    noBtn.style.position = "fixed";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";

});


// CHUVA DE CORAÇÕES 💖

function chuvaDeCoracoes() {

    const emojis = ["💗", "💖", "💕", "💘", "❤️", "😍", "🥰", "❤️‍🔥", "💝"];

    // Cria corações continuamente durante 30 segundos
    const intervalo = setInterval(() => {

        const coracao = document.createElement("div");

        coracao.innerHTML =
            emojis[Math.floor(Math.random() * emojis.length)];

        coracao.classList.add("coracao");

        coracao.style.left = Math.random() * 100 + "vw";

        coracao.style.animationDuration =
            (Math.random() * 3 + 3) + "s";

        coracao.style.fontSize =
            (Math.random() * 20 + 15) + "px";

        document.body.appendChild(coracao);

        setTimeout(() => {
            coracao.remove();
        }, 6500);

    }, 100);

    // Para de criar novos corações após 30 segundos
    setTimeout(() => {
        clearInterval(intervalo);
    }, 30000);
}
