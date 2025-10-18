document.addEventListener("DOMContentLoaded", () => {
    const links = document.querySelectorAll("[data-page]");
    const main = document.getElementById("conteudo");
    const pagina_incial = main.innerHTML;

    async function carregar_Pagina(pagina, adicionar_Ao_Historico = true) {
        try {
            if (pagina === "index") {
                main.innerHTML = pagina_incial;

                window.scrollTo(0, 0);
            } else {
                const resposta = await fetch(`${pagina}.html`);
                const html = await resposta.text();
                main.innerHTML = html;

                main.classList.remove("fade-in", "slide-in-left");
                main.classList.add("fade-in");

                window.scrollTo(0, 0);
            }

            if (adicionar_Ao_Historico) {
                const nova_url = pagina === "index" ? "/" : `/${pagina}`;
                history.pushState({pagina}, null, nova_url);
            }
        } catch (erro) {
            main.innerHTML = "<p>Erro ao carregar conteúdo.</p>";
        }  
    }

    links.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const pagina = link.getAttribute("data-page");
            carregar_Pagina(pagina);
        });
    });

    window.addEventListener("popstate", (evento) => {
        const pagina = evento.state?.pagina || "index";
        carregar_Pagina(pagina, false);
    });
});