const botoesCurtir = document.querySelectorAll(".curtir");

botoesCurtir.forEach(function (botaoCurtir) {
    let curtiu = false;

    botaoCurtir.addEventListener("click", curtir);

    function curtir() {
        const contador = botaoCurtir.querySelector("span");

        // Animação direto pelo JavaScript (funciona mesmo sem mexer no CSS)
        botaoCurtir.animate([
            { transform: "scale(1)" },
            { transform: "scale(1.25)" },
            { transform: "scale(0.95)" },
            { transform: "scale(1)" }
        ], {
            duration: 300,
            easing: "ease"
        });

        if (curtiu === false) {
            contador.textContent++;
            curtiu = true;
            botaoCurtir.style.backgroundColor = "#ff4d6d";
            botaoCurtir.style.color = "white";

            // Cria o coração flutuante
            const coracao = document.createElement("span");
            coracao.textContent = "❤️ +1";
            coracao.style.position = "absolute";
            coracao.style.fontWeight = "bold";
            coracao.style.fontSize = "1.1rem";
            coracao.style.color = "#e63946";
            coracao.style.pointerEvents = "none";
            coracao.style.zIndex = "1000";

            const rect = botaoCurtir.getBoundingClientRect();
            coracao.style.left = `${rect.left + rect.width / 2}px`;
            coracao.style.top = `${rect.top + window.scrollY - 10}px`;

            document.body.appendChild(coracao);

            coracao.animate([
                { opacity: 1, transform: "translate(-50%, 0) scale(0.8)" },
                { opacity: 0, transform: "translate(-50%, -45px) scale(1.3)" }
            ], {
                duration: 800,
                easing: "ease-out"
            });

            setTimeout(() => {
                coracao.remove();
            }, 800);
        } else {
            contador.textContent--;
            curtiu = false;
            botaoCurtir.style.backgroundColor = "";
            botaoCurtir.style.color = "";
        }
    }
});

const btnTema = document.querySelector(".btn-tema");
if (btnTema) {
    btnTema.addEventListener("click", mudarTema);
}

function mudarTema() {
    document.body.classList.toggle("tema-escuro");
}