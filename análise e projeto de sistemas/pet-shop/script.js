document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("form_petshop");
    const tabelaCorpo = document.querySelector("#tabela_animais tbody");
    const precoTotalEl = document.getElementById("preco_total");
    const listaHistoricoEl = document.getElementById("lista_historico");
    const btnLimparHistorico = document.getElementById("botao_limpar_historico");

    if (!form || !tabelaCorpo || !precoTotalEl || !listaHistoricoEl) {
        return;
    }

    function carregarHistorico() {
        try {
            const raw = localStorage.getItem("petshop_historico");
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return [];
        }
    }

    function salvarHistorico() {
        localStorage.setItem("petshop_historico", JSON.stringify(historicoAtendimentos));
    }

    function escaparHTML(texto) {
        const div = document.createElement("div");
        div.textContent = String(texto ?? "");
        return div.innerHTML;
    }

    function normalizarPorte(porteTexto) {
        return String(porteTexto ?? "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .trim();
    }

    function obterMultiplicadorPorte(porteTexto) {
        const porte = normalizarPorte(porteTexto);

        if (porte.startsWith("medio")) {
            return 1.1;
        }
        if (porte.startsWith("grande")) {
            return 1.15;
        }
        return 1;
    }

    function parsePreco(texto) {
        const limpo = String(texto ?? "")
            .replace(/R\$/gi, "")
            .replace(/\s+/g, "")
            .trim();

        if (!limpo) return 0;

        const normalizado = limpo.includes(",")
            ? limpo.replace(/\./g, "").replace(",", ".")
            : limpo;

        const valor = parseFloat(normalizado);
        return Number.isFinite(valor) && valor >= 0 ? valor : 0;
    }

    function calcularPrecoComPorte(precoBase, porteTexto) {
        const multiplicador = obterMultiplicadorPorte(porteTexto);
        return Number((precoBase * multiplicador).toFixed(2));
    }

    let historicoAtendimentos = carregarHistorico();

    function formatarMoeda(valor) {
        const numero = Number.isFinite(valor) ? valor : 0;
        return numero.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
    }

    function obterAnimaisDaTabela() {
        const linhas = tabelaCorpo.querySelectorAll("tr");
        const animais = [];

        linhas.forEach(linha => {
            const celulas = linha.querySelectorAll("td");
            if (celulas.length < 4) return;

            const nome = celulas[0].textContent.trim();
            const porte = celulas[1].textContent.trim();
            const servico = celulas[2].textContent.trim();
            const precoBase = parsePreco(celulas[3].textContent);
            const precoFinal = calcularPrecoComPorte(precoBase, porte);

            if (nome !== "" || servico !== "" || precoBase > 0) {
                animais.push({
                    nome: nome || "Sem nome",
                    porte,
                    servico,
                    precoBase,
                    preco: precoFinal
                });
            }
        });

        return animais;
    }

    function calcularTotal() {
        const animais = obterAnimaisDaTabela();
        const total = animais.reduce((acc, item) => acc + item.preco, 0);

        precoTotalEl.textContent = formatarMoeda(total);
        return total;
    }

    tabelaCorpo.addEventListener("input", calcularTotal);

    function renderizarHistorico() {
        listaHistoricoEl.innerHTML = "";

        if (historicoAtendimentos.length === 0) {
            listaHistoricoEl.innerHTML = '<p class="aviso_vazio">Nenhum atendimento registrado ainda.</p>';
            return;
        }

        const fragment = document.createDocumentFragment();

        for (let i = historicoAtendimentos.length - 1; i >= 0; i--) {
            const registro = historicoAtendimentos[i];
            const animais = Array.isArray(registro.animais) ? registro.animais : [];

            const card = document.createElement("div");
            card.className = "card_atendimento";

            const listaAnimaisHTML = animais.map(animal => `
                <li>
                    <strong>${escaparHTML(animal.nome)}</strong> (${escaparHTML(animal.porte || "Porte não inf.")}) —
                    ${escaparHTML(animal.servico || "Serviço não inf.")} :
                    <span>${formatarMoeda(parsePreco(animal.preco))}</span>
                </li>
            `).join("");

            card.innerHTML = `
                <div class="card_topo">
                    <div>
                        <strong>Tutor:</strong> ${escaparHTML(registro.tutor)} |
                        <strong>Tel:</strong> ${escaparHTML(registro.telefone)}
                    </div>
                    <small>${escaparHTML(registro.data)}</small>
                </div>
                <ul class="card_animais">
                    ${listaAnimaisHTML}
                </ul>
                <div class="card_rodape">
                    <strong>Total Pago: ${formatarMoeda(parsePreco(registro.total))}</strong>
                    <button type="button" class="btn_excluir" data-index="${i}">Excluir</button>
                </div>
            `;

            fragment.appendChild(card);
        }

        listaHistoricoEl.appendChild(fragment);
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const tutorInput = document.getElementById("tutor");
        const telefoneInput = document.getElementById("telefone");
        const tutor = tutorInput ? tutorInput.value.trim() : "";
        const telefone = telefoneInput ? telefoneInput.value.trim() : "";

        const animais = obterAnimaisDaTabela();

        if (animais.length === 0) {
            alert("Preencha pelo menos um animal na tabela antes de registrar.");
            return;
        }

        const totalCalculado = animais.reduce((acc, item) => acc + item.preco, 0);

        const novoRegistro = {
            tutor,
            telefone,
            data: new Date().toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" }),
            animais,
            total: totalCalculado
        };

        historicoAtendimentos.push(novoRegistro);
        salvarHistorico();

        form.reset();
        tabelaCorpo.querySelectorAll("td").forEach(td => {
            td.textContent = "";
        });
        calcularTotal();
        renderizarHistorico();
    });

    listaHistoricoEl.addEventListener("click", (event) => {
        const botaoExcluir = event.target.closest(".btn_excluir");
        if (!botaoExcluir) return;

        const index = Number(botaoExcluir.dataset.index);
        if (Number.isInteger(index) && index >= 0 && index < historicoAtendimentos.length) {
            historicoAtendimentos.splice(index, 1);
            salvarHistorico();
            renderizarHistorico();
        }
    });

    if (btnLimparHistorico) {
        btnLimparHistorico.addEventListener("click", () => {
            if (historicoAtendimentos.length > 0 && confirm("Deseja realmente apagar todo o histórico?")) {
                historicoAtendimentos = [];
                localStorage.removeItem("petshop_historico");
                renderizarHistorico();
            }
        });
    }

    calcularTotal();
    renderizarHistorico();
});