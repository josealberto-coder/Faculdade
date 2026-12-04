const SALA_NOME = "Sala-1";
        const HORARIOS = [14, 10, 11];
        const LIMITE_ESTUDANTES = 2;
        const ANTECEDENCIA_LEMBRETE_MINUTOS = 30;

        const obterDataHojeISO = () => {
            const agora = new Date();
            const ano = agora.getFullYear();
            const mes = String(agora.getMonth() + 1).padStart(2, "0");
            const dia = String(agora.getDate()).padStart(2, "0");
            return `${ano}-${mes}-${dia}`;
        };

        const formatarDataBR = (dataISO) => {
            if (!dataISO || !/^\d{4}-\d{2}-\d{2}$/.test(dataISO)) return dataISO || "";
            const [ano, mes, dia] = dataISO.split("-");
            return `${dia}/${mes}/${ano}`;
        };

        const formatarHoraHHMM = (hora, minuto = 0) => {
            const totalMinutos = ((hora * 60 + minuto) % 1440 + 1440) % 1440;
            const h = Math.floor(totalMinutos / 60);
            const m = totalMinutos % 60;
            return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
        };

        const normalizarNome = (nome) => String(nome || "").trim().replace(/\s+/g, " ").toLowerCase();

        const criarEstruturaDia = () => ({
            14: [],
            10: [],
            11: []
        });

        const carregarReservas = () => {
            try {
                const bruto = JSON.parse(localStorage.getItem("reservas_sala1"));
                if (!bruto || typeof bruto !== "object" || Array.isArray(bruto)) {
                    return { [obterDataHojeISO()]: criarEstruturaDia() };
                }

                const ehFormatoAntigo = HORARIOS.some((h) => Array.isArray(bruto[h]) || Array.isArray(bruto[String(h)]));
                if (ehFormatoAntigo) {
                    const hoje = obterDataHojeISO();
                    const migrado = { [hoje]: criarEstruturaDia() };
                    HORARIOS.forEach((h) => {
                        const lista = bruto[h] || bruto[String(h)];
                        migrado[hoje][h] = Array.isArray(lista) ? [...lista] : [];
                    });
                    return migrado;
                }

                const resultado = {};
                Object.keys(bruto).forEach((dataChave) => {
                    const dia = bruto[dataChave];
                    if (!dia || typeof dia !== "object") return;
                    resultado[dataChave] = criarEstruturaDia();
                    HORARIOS.forEach((h) => {
                        const lista = dia[h] || dia[String(h)];
                        resultado[dataChave][h] = Array.isArray(lista) ? [...lista] : [];
                    });
                });

                return Object.keys(resultado).length > 0
                    ? resultado
                    : { [obterDataHojeISO()]: criarEstruturaDia() };
            } catch (e) {
                return { [obterDataHojeISO()]: criarEstruturaDia() };
            }
        };

        let reservasPorData = carregarReservas();
        let lembretesEnviados = JSON.parse(localStorage.getItem("lembretes_sala1")) || {};
        let historicoTrocas = JSON.parse(localStorage.getItem("historico_trocas_sala1")) || [];
        let dataAtivaISO = obterDataHojeISO();
        let modoDataAtual = "hoje";
        let tipoConsultaAtual = "livres";
        let timerFeedback = null;

        const garantirData = (dataISO) => {
            const chave = dataISO || obterDataHojeISO();
            if (!reservasPorData[chave] || typeof reservasPorData[chave] !== "object") {
                reservasPorData[chave] = criarEstruturaDia();
            }
            HORARIOS.forEach((h) => {
                if (!Array.isArray(reservasPorData[chave][h])) {
                    reservasPorData[chave][h] = [];
                }
            });
            return chave;
        };

        const obterMapaDia = (dataISO) => {
            const chave = garantirData(dataISO);
            return reservasPorData[chave];
        };

        const atualizarVisibilidadeInputsData = () => {
            const escolher = modoDataAtual === "escolher";
            const inputConsulta = document.getElementById("filtro_data_consulta");
            const inputReserva = document.getElementById("input_data_reserva");

            if (inputConsulta) inputConsulta.style.display = escolher ? "inline-block" : "none";
            if (inputReserva) inputReserva.style.display = escolher ? "block" : "none";
        };

        const alterarModoData = (novoModo) => {
            modoDataAtual = novoModo === "escolher" ? "escolher" : "hoje";
            document.getElementById("modo_data_consulta").value = modoDataAtual;
            document.getElementById("modo_data_reserva").value = modoDataAtual;
            atualizarVisibilidadeInputsData();

            if (modoDataAtual === "hoje") {
                sincronizarDataGlobal(obterDataHojeISO());
            } else {
                const atual = obterDataSelecionada();
                sincronizarDataGlobal(atual);
            }
        };

        const alterarTipoConsulta = (novoTipo) => {
            tipoConsultaAtual = novoTipo === "todos" ? "todos" : "livres";
            const selectTipo = document.getElementById("filtro_tipo_consulta");
            if (selectTipo) selectTipo.value = tipoConsultaAtual;
            renderizarConsultaHorarios();
        };

        const obterDataSelecionada = () => {
            if (modoDataAtual === "hoje") {
                const hoje = obterDataHojeISO();
                dataAtivaISO = garantirData(hoje);
                return dataAtivaISO;
            }

            const inputReserva = document.getElementById("input_data_reserva");
            const inputConsulta = document.getElementById("filtro_data_consulta");
            const valor = (inputReserva && inputReserva.value) || (inputConsulta && inputConsulta.value) || dataAtivaISO || obterDataHojeISO();
            dataAtivaISO = garantirData(valor);
            return dataAtivaISO;
        };

        const sincronizarDataGlobal = (novaData) => {
            const dataValida = garantirData(novaData || obterDataHojeISO());
            dataAtivaISO = dataValida;
            document.getElementById("input_data_reserva").value = dataValida;
            document.getElementById("filtro_data_consulta").value = dataValida;

            if (dataValida !== obterDataHojeISO() && modoDataAtual !== "escolher") {
                modoDataAtual = "escolher";
                document.getElementById("modo_data_consulta").value = "escolher";
                document.getElementById("modo_data_reserva").value = "escolher";
                atualizarVisibilidadeInputsData();
            }

            atualizarInterface();
        };

        const encontrarReservaAtivaDoAluno = (nomeEstudante) => {
            const alvo = normalizarNome(nomeEstudante);
            const datasOrdenadas = Object.keys(reservasPorData).sort();

            for (const dataISO of datasOrdenadas) {
                const dia = reservasPorData[dataISO];
                if (!dia || typeof dia !== "object") continue;

                for (const hora of HORARIOS) {
                    const estudantes = Array.isArray(dia[hora]) ? dia[hora] : [];
                    const encontrado = estudantes.find((e) => normalizarNome(e) === alvo);
                    if (encontrado) {
                        return { dataISO, hora, estudante: encontrado };
                    }
                }
            }
            return null;
        };

        const podeAlterarAntesDoLembrete = (dataISO, hora) => {
            const hojeISO = obterDataHojeISO();
            if (dataISO > hojeISO) return true;
            if (dataISO < hojeISO) return false;

            const agora = new Date();
            const minutosAtuais = agora.getHours() * 60 + agora.getMinutes();
            const minutosLembrete = hora * 60 - ANTECEDENCIA_LEMBRETE_MINUTOS;
            return minutosAtuais < minutosLembrete;
        };

        const podeCancelarReserva = (dataISO, hora) => podeAlterarAntesDoLembrete(dataISO, hora);

        const podeTrocarHorario = (dataISO, hora) => podeAlterarAntesDoLembrete(dataISO, hora);

        const salvarEstado = () => {
            localStorage.setItem("reservas_sala1", JSON.stringify(reservasPorData));
            localStorage.setItem("lembretes_sala1", JSON.stringify(lembretesEnviados));
            localStorage.setItem("historico_trocas_sala1", JSON.stringify(historicoTrocas));
        };

        const alternarAba = (aba) => {
            document.getElementById("btn_aba_consultar").classList.toggle("ativa", aba === "consultar");
            document.getElementById("btn_aba_reservas").classList.toggle("ativa", aba === "reservas");
            document.getElementById("btn_aba_minhas_reservas").classList.toggle("ativa", aba === "minhas_reservas");
            document.getElementById("btn_aba_trocas").classList.toggle("ativa", aba === "trocas");

            document.getElementById("conteudo_aba_consultar").classList.toggle("ativa", aba === "consultar");
            document.getElementById("conteudo_aba_reservas").classList.toggle("ativa", aba === "reservas");
            document.getElementById("conteudo_aba_minhas_reservas").classList.toggle("ativa", aba === "minhas_reservas");
            document.getElementById("conteudo_aba_trocas").classList.toggle("ativa", aba === "trocas");

            if (aba === "consultar") {
                renderizarConsultaHorarios();
            } else if (aba === "minhas_reservas") {
                renderizarMinhasReservas();
            } else if (aba === "trocas") {
                renderizarHistorico();
            }
        };

        const mostrarFeedback = (mensagem, tipo = "sucesso") => {
            const box = document.getElementById("alerta_feedback");
            box.textContent = mensagem;
            box.className = `alerta_feedback visivel ${tipo}`;

            if (timerFeedback) clearTimeout(timerFeedback);
            timerFeedback = setTimeout(() => {
                box.classList.remove("visivel");
            }, 6000);
        };

        const obterNomeInput = () => {
            const input = document.getElementById("input_estudante");
            const nome = input.value.trim().replace(/\s+/g, " ");

            if (!nome) {
                mostrarFeedback("Informe o nome do estudante para continuar.", "erro");
                input.focus();
                return null;
            }

            return nome;
        };

        const atualizarEstadoBotoesPrincipais = () => {
            const dataISO = obterDataSelecionada();
            const horaSelecionada = parseInt(document.getElementById("select_horario_principal").value, 10);
            const btnCancelar = document.getElementById("btn_cancelar_principal");
            const btnTrocar = document.getElementById("btn_trocar_principal");
            const permitido = podeAlterarAntesDoLembrete(dataISO, horaSelecionada);
            const horaLembreteFmt = formatarHoraHHMM(horaSelecionada, -ANTECEDENCIA_LEMBRETE_MINUTOS);

            btnCancelar.disabled = !permitido;
            btnCancelar.title = permitido
                ? `Cancelar reserva (disponível até ${horaLembreteFmt})`
                : `Prazo encerrado: cancelamento permitido apenas antes do lembrete (${horaLembreteFmt}).`;

            btnTrocar.disabled = !permitido;
            btnTrocar.title = permitido
                ? `Trocar horário (disponível até ${horaLembreteFmt})`
                : `Prazo encerrado: troca permitida apenas antes do lembrete (${horaLembreteFmt}).`;
        };

        const atualizarOpcoesDestino = () => {
            const origem = parseInt(document.getElementById("select_horario_principal").value, 10);
            const selectDestino = document.getElementById("select_horario_destino");

            selectDestino.innerHTML = "";
            HORARIOS.filter((h) => h !== origem).forEach((h) => {
                const option = document.createElement("option");
                option.value = h;
                option.textContent = `${String(h).padStart(2, "0")}:00`;
                selectDestino.appendChild(option);
            });

            atualizarEstadoBotoesPrincipais();
        };

        const renderizarConsultaHorarios = () => {
            const dataISO = obterDataSelecionada();
            const mapaDia = obterMapaDia(dataISO);
            const listaConsulta = document.getElementById("lista_consulta_horarios");
            const subtitulo = document.getElementById("subtitulo_consulta");
            listaConsulta.innerHTML = "";

            const verTudo = tipoConsultaAtual === "todos";
            if (subtitulo) {
                subtitulo.textContent = verTudo
                    ? "Todos os horários da sala na data escolhida (livres e lotados)"
                    : "Apenas horários com vagas disponíveis na data escolhida";
            }

            const horariosExibidos = verTudo
                ? HORARIOS
                : HORARIOS.filter((hora) => (mapaDia[hora] || []).length < LIMITE_ESTUDANTES);

            if (horariosExibidos.length === 0) {
                const liVazio = document.createElement("li");
                liVazio.className = "lista_vazia";
                liVazio.textContent = `Não há horários livres em ${formatarDataBR(dataISO)} (todos estão lotados).`;
                listaConsulta.appendChild(liVazio);
                return;
            }

            horariosExibidos.forEach((hora) => {
                const estudantes = mapaDia[hora] || [];
                const textoVagas = `${estudantes.length} de ${LIMITE_ESTUDANTES} vagas ocupadas`;
                const lotado = estudantes.length >= LIMITE_ESTUDANTES;
                const parcial = estudantes.length === 1;

                const li = document.createElement("li");
                li.className = "linha_consulta";

                const info = document.createElement("div");
                info.className = "info_item";

                const horaEl = document.createElement("strong");
                horaEl.textContent = `${String(hora).padStart(2, "0")}:00 • ${formatarDataBR(dataISO)}`;

                const detalheEl = document.createElement("span");
                detalheEl.textContent = estudantes.length === 0
                    ? `${textoVagas} • Nenhum estudante`
                    : `${textoVagas} • ${estudantes.join(" e ")}`;

                info.appendChild(horaEl);
                info.appendChild(detalheEl);

                const pill = document.createElement("span");
                if (lotado) {
                    pill.className = "status_pill lotado";
                    pill.textContent = "Lotado";
                } else if (parcial) {
                    pill.className = "status_pill parcial";
                    pill.textContent = "1 vaga restante";
                } else {
                    pill.className = "status_pill";
                    pill.textContent = "Livre";
                }

                li.appendChild(info);
                li.appendChild(pill);
                listaConsulta.appendChild(li);
            });
        };

        const cancelarReservaDireta = (dataISO, hora, nomeEstudante) => {
            if (!podeCancelarReserva(dataISO, hora)) {
                const horaLembreteFmt = formatarHoraHHMM(hora, -ANTECEDENCIA_LEMBRETE_MINUTOS);
                mostrarFeedback(
                    `Não é possível cancelar a reserva da ${SALA_NOME} em ${formatarDataBR(dataISO)} às ${String(hora).padStart(2, "0")}:00 após o lembrete (${horaLembreteFmt}).`,
                    "erro"
                );
                renderizarMinhasReservas();
                return;
            }

            const mapaDia = obterMapaDia(dataISO);
            const estudantes = mapaDia[hora];
            const indice = estudantes.findIndex((e) => normalizarNome(e) === normalizarNome(nomeEstudante));
            if (indice === -1) return;

            estudantes.splice(indice, 1);
            salvarEstado();
            atualizarInterface();
            mostrarFeedback(
                `Reserva de ${nomeEstudante} na ${SALA_NOME} em ${formatarDataBR(dataISO)} às ${String(hora).padStart(2, "0")}:00 cancelada.`,
                "info"
            );
        };

        const renderizarMinhasReservas = () => {
            const lista = document.getElementById("lista_minhas_reservas");
            const contador = document.getElementById("contador_reservas");
            const filtro = normalizarNome(document.getElementById("input_filtro_reservas").value || "");

            const todasReservas = [];
            Object.keys(reservasPorData)
                .sort()
                .forEach((dataISO) => {
                    const dia = reservasPorData[dataISO];
                    if (!dia || typeof dia !== "object") return;
                    HORARIOS.forEach((hora) => {
                        const listaHora = Array.isArray(dia[hora]) ? dia[hora] : [];
                        listaHora.forEach((estudante) => {
                            todasReservas.push({ dataISO, hora, estudante });
                        });
                    });
                });

            contador.textContent = todasReservas.length;
            lista.innerHTML = "";

            const filtradas = todasReservas.filter(
                (item) => !filtro || normalizarNome(item.estudante).includes(filtro)
            );

            if (filtradas.length === 0) {
                const liVazio = document.createElement("li");
                liVazio.className = "lista_vazia";
                liVazio.textContent = todasReservas.length === 0
                    ? `Nenhuma reserva ativa na ${SALA_NOME} no momento.`
                    : "Nenhuma reserva encontrada para o nome pesquisado.";
                lista.appendChild(liVazio);
                return;
            }

            filtradas.forEach((item) => {
                const li = document.createElement("li");
                li.className = "item_lista";

                const info = document.createElement("div");
                info.className = "info_item";

                const nomeEl = document.createElement("strong");
                nomeEl.textContent = item.estudante;

                const permitidoCancelar = podeCancelarReserva(item.dataISO, item.hora);
                const horaLembreteFmt = formatarHoraHHMM(item.hora, -ANTECEDENCIA_LEMBRETE_MINUTOS);
                const detalheEl = document.createElement("span");
                detalheEl.textContent = permitidoCancelar
                    ? `${SALA_NOME} • ${formatarDataBR(item.dataISO)} às ${String(item.hora).padStart(2, "0")}:00 (alteração até ${horaLembreteFmt})`
                    : `${SALA_NOME} • ${formatarDataBR(item.dataISO)} às ${String(item.hora).padStart(2, "0")}:00 (prazo do lembrete encerrado às ${horaLembreteFmt})`;

                info.appendChild(nomeEl);
                info.appendChild(detalheEl);

                const btnCancelar = document.createElement("button");
                btnCancelar.type = "button";
                btnCancelar.className = "btn_remover_item";
                btnCancelar.disabled = !permitidoCancelar;
                btnCancelar.textContent = permitidoCancelar ? "Cancelar" : "Encerrado";
                btnCancelar.title = permitidoCancelar
                    ? `Cancelar esta reserva (até ${horaLembreteFmt})`
                    : `Cancelamento disponível apenas antes do lembrete (${horaLembreteFmt})`;
                btnCancelar.onclick = () => cancelarReservaDireta(item.dataISO, item.hora, item.estudante);

                li.appendChild(info);
                li.appendChild(btnCancelar);
                lista.appendChild(li);
            });
        };

        const renderizarHistorico = () => {
            const lista = document.getElementById("lista_historico_trocas");
            const contador = document.getElementById("contador_trocas");
            const btnLimpar = document.getElementById("btn_limpar_historico");
            const filtro = normalizarNome(document.getElementById("input_filtro_trocas").value || "");

            contador.textContent = historicoTrocas.length;
            btnLimpar.style.display = historicoTrocas.length > 0 ? "inline-block" : "none";
            lista.innerHTML = "";

            const trocasFiltradas = historicoTrocas
                .map((item, indiceOriginal) => ({ ...item, indiceOriginal }))
                .filter((item) => !filtro || normalizarNome(item.estudante).includes(filtro));

            if (trocasFiltradas.length === 0) {
                const liVazio = document.createElement("li");
                liVazio.className = "lista_vazia";
                liVazio.textContent = historicoTrocas.length === 0
                    ? "Nenhuma troca de horário realizada até o momento."
                    : "Nenhuma troca encontrada para o nome pesquisado.";
                lista.appendChild(liVazio);
                return;
            }

            trocasFiltradas.forEach((item) => {
                const li = document.createElement("li");
                li.className = "item_lista";

                const info = document.createElement("div");
                info.className = "info_item";

                const nomeEl = document.createElement("strong");
                nomeEl.textContent = item.estudante;

                const dataTexto = item.dataISO ? `${formatarDataBR(item.dataISO)} • ` : "";
                const detalheEl = document.createElement("span");
                detalheEl.textContent = `${dataTexto}De ${String(item.origem).padStart(2, "0")}:00 para ${String(item.destino).padStart(2, "0")}:00 • ${item.horarioRegistro}`;

                info.appendChild(nomeEl);
                info.appendChild(detalheEl);

                const btnRemover = document.createElement("button");
                btnRemover.type = "button";
                btnRemover.className = "btn_remover_item";
                btnRemover.textContent = "Remover";
                btnRemover.onclick = () => removerItemHistorico(item.indiceOriginal);

                li.appendChild(info);
                li.appendChild(btnRemover);
                lista.appendChild(li);
            });
        };

        const removerItemHistorico = (index) => {
            historicoTrocas.splice(index, 1);
            salvarEstado();
            renderizarHistorico();
            mostrarFeedback("Registo removido de Minhas Trocas.", "info");
        };

        const limparHistorico = () => {
            if (historicoTrocas.length === 0) return;
            historicoTrocas = [];
            salvarEstado();
            renderizarHistorico();
            mostrarFeedback("Histórico de trocas excluído com sucesso.", "info");
        };

        const dispararLembrete = (dataISO, hora, estudantes, minutosFaltantes) => {
            const dataFmt = formatarDataBR(dataISO);
            const horarioFmt = `${String(hora).padStart(2, "0")}:00`;
            const mensagem = `Lembrete • ${SALA_NOME} | Data: ${dataFmt} | Horário: ${horarioFmt} — Faltam ${minutosFaltantes} min (${estudantes.join(" e ")}).`;

            if ("Notification" in window && Notification.permission === "granted") {
                new Notification(`Lembrete • ${SALA_NOME}`, {
                    body: `Sala: ${SALA_NOME} • Data: ${dataFmt} • Horário: ${horarioFmt} (${estudantes.join(" e ")})`,
                    icon: "favicon.png"
                });
            }

            mostrarFeedback(mensagem, "lembrete");
        };

        const verificarLembretes = () => {
            const agora = new Date();
            const minutosAtuais = agora.getHours() * 60 + agora.getMinutes();
            const hojeISO = obterDataHojeISO();
            const mapaHoje = reservasPorData[hojeISO];
            if (!mapaHoje) return;

            HORARIOS.forEach((horaReservada) => {
                const estudantes = mapaHoje[horaReservada] || [];
                const minutosReservados = horaReservada * 60;
                const minutosFaltantes = minutosReservados - minutosAtuais;
                const chaveAviso = `${hojeISO}_${horaReservada}h_30min_${estudantes.join(",")}`;

                if (
                    estudantes.length > 0 &&
                    minutosFaltantes > 0 &&
                    minutosFaltantes <= ANTECEDENCIA_LEMBRETE_MINUTOS &&
                    !lembretesEnviados[chaveAviso]
                ) {
                    lembretesEnviados[chaveAviso] = true;
                    salvarEstado();
                    dispararLembrete(hojeISO, horaReservada, estudantes, minutosFaltantes);
                }
            });
        };

        const atualizarInterface = () => {
            const dataISO = obterDataSelecionada();
            const mapaDia = obterMapaDia(dataISO);

            HORARIOS.forEach((hora) => {
                const estudantes = mapaDia[hora] || [];
                const card = document.getElementById(`card_${hora}h`);
                const pill = document.getElementById(`pill_${hora}h`);
                const vagas = document.getElementById(`vagas_${hora}h`);
                const lista = document.getElementById(`ocupantes_${hora}h`);

                const textoVagas = `${estudantes.length} de ${LIMITE_ESTUDANTES} vagas ocupadas`;
                vagas.textContent = `${textoVagas} (${formatarDataBR(dataISO)})`;
                lista.innerHTML = "";
                card.classList.remove("parcial", "lotado");

                if (estudantes.length === 0) {
                    pill.textContent = "Livre";

                    const li = document.createElement("li");
                    li.className = "vazio";
                    li.textContent = "Nenhum estudante reservado";
                    lista.appendChild(li);
                } else {
                    if (estudantes.length === 1) {
                        pill.textContent = "1 vaga restante";
                        card.classList.add("parcial");
                    } else {
                        pill.textContent = "Lotado";
                        card.classList.add("lotado");
                    }

                    estudantes.forEach((nome) => {
                        const li = document.createElement("li");
                        li.textContent = nome;
                        lista.appendChild(li);
                    });
                }
            });

            renderizarConsultaHorarios();
            atualizarEstadoBotoesPrincipais();
            renderizarMinhasReservas();
            renderizarHistorico();
        };

        const reservarSala = () => {
            const nome = obterNomeInput();
            if (!nome) return;

            const reservaExistente = encontrarReservaAtivaDoAluno(nome);
            if (reservaExistente) {
                mostrarFeedback(
                    `${reservaExistente.estudante} já possui uma reserva ativa na ${SALA_NOME} em ${formatarDataBR(reservaExistente.dataISO)} às ${String(reservaExistente.hora).padStart(2, "0")}:00 (veja na aba Minhas Reservas).`,
                    "erro"
                );
                renderizarMinhasReservas();
                return;
            }

            const dataISO = obterDataSelecionada();
            const mapaDia = obterMapaDia(dataISO);
            const hora = parseInt(document.getElementById("select_horario_principal").value, 10);
            const estudantes = mapaDia[hora];

            if (estudantes.length >= LIMITE_ESTUDANTES) {
                mostrarFeedback(
                    `O horário das ${String(hora).padStart(2, "0")}:00 em ${formatarDataBR(dataISO)} na ${SALA_NOME} já atingiu o limite de 2 estudantes.`,
                    "erro"
                );
                return;
            }

            if ("Notification" in window && Notification.permission === "default") {
                Notification.requestPermission();
            }

            estudantes.push(nome);
            salvarEstado();
            atualizarInterface();
            mostrarFeedback(
                `Reserva confirmada para ${nome} na ${SALA_NOME} em ${formatarDataBR(dataISO)} às ${String(hora).padStart(2, "0")}:00.`,
                "sucesso"
            );
            verificarLembretes();
        };

        const cancelarReserva = () => {
            const dataISO = obterDataSelecionada();
            const hora = parseInt(document.getElementById("select_horario_principal").value, 10);

            if (!podeCancelarReserva(dataISO, hora)) {
                const horaLembreteFmt = formatarHoraHHMM(hora, -ANTECEDENCIA_LEMBRETE_MINUTOS);
                mostrarFeedback(
                    `O cancelamento na ${SALA_NOME} para ${formatarDataBR(dataISO)} às ${String(hora).padStart(2, "0")}:00 só é permitido antes do lembrete (${horaLembreteFmt}).`,
                    "erro"
                );
                return;
            }

            const nome = obterNomeInput();
            if (!nome) return;

            const mapaDia = obterMapaDia(dataISO);
            const estudantes = mapaDia[hora];
            const indice = estudantes.findIndex((e) => normalizarNome(e) === normalizarNome(nome));

            if (indice === -1) {
                mostrarFeedback(
                    `Nenhuma reserva encontrada para "${nome}" na ${SALA_NOME} em ${formatarDataBR(dataISO)} às ${String(hora).padStart(2, "0")}:00.`,
                    "erro"
                );
                return;
            }

            estudantes.splice(indice, 1);
            salvarEstado();
            atualizarInterface();
            mostrarFeedback(
                `Reserva de ${nome} na ${SALA_NOME} em ${formatarDataBR(dataISO)} às ${String(hora).padStart(2, "0")}:00 cancelada.`,
                "info"
            );
        };

        const trocarHorario = () => {
            const nome = obterNomeInput();
            if (!nome) return;

            const dataISO = obterDataSelecionada();
            const mapaDia = obterMapaDia(dataISO);
            const horaOrigem = parseInt(document.getElementById("select_horario_principal").value, 10);

            if (!podeTrocarHorario(dataISO, horaOrigem)) {
                const horaLembreteFmt = formatarHoraHHMM(horaOrigem, -ANTECEDENCIA_LEMBRETE_MINUTOS);
                mostrarFeedback(
                    `A troca na ${SALA_NOME} para ${formatarDataBR(dataISO)} às ${String(horaOrigem).padStart(2, "0")}:00 só é permitida antes do lembrete (${horaLembreteFmt}).`,
                    "erro"
                );
                return;
            }

            const horaDestino = parseInt(document.getElementById("select_horario_destino").value, 10);
            const estudantesOrigem = mapaDia[horaOrigem];
            const indiceOrigem = estudantesOrigem.findIndex((e) => normalizarNome(e) === normalizarNome(nome));

            if (indiceOrigem === -1) {
                mostrarFeedback(
                    `Nenhuma reserva encontrada para "${nome}" na ${SALA_NOME} em ${formatarDataBR(dataISO)} às ${String(horaOrigem).padStart(2, "0")}:00.`,
                    "erro"
                );
                return;
            }

            const estudantesDestino = mapaDia[horaDestino];

            if (estudantesDestino.length >= LIMITE_ESTUDANTES) {
                mostrarFeedback(
                    `O horário das ${String(horaDestino).padStart(2, "0")}:00 em ${formatarDataBR(dataISO)} na ${SALA_NOME} está lotado.`,
                    "erro"
                );
                return;
            }

            if (estudantesDestino.some((e) => normalizarNome(e) === normalizarNome(nome))) {
                mostrarFeedback(
                    `${nome} já possui reserva às ${String(horaDestino).padStart(2, "0")}:00 em ${formatarDataBR(dataISO)} na ${SALA_NOME}.`,
                    "erro"
                );
                return;
            }

            const [estudanteMovido] = estudantesOrigem.splice(indiceOrigem, 1);
            estudantesDestino.push(estudanteMovido);

            const agora = new Date();
            historicoTrocas.unshift({
                estudante: estudanteMovido,
                dataISO,
                origem: horaOrigem,
                destino: horaDestino,
                horarioRegistro: agora.toLocaleTimeString("pt-br", { hour: "2-digit", minute: "2-digit" })
            });

            salvarEstado();
            atualizarInterface();
            mostrarFeedback(
                `Horário de ${estudanteMovido} na ${SALA_NOME} em ${formatarDataBR(dataISO)} alterado de ${String(horaOrigem).padStart(2, "0")}:00 para ${String(horaDestino).padStart(2, "0")}:00.`,
                "sucesso"
            );
            verificarLembretes();
        };

        document.getElementById("select_horario_principal").addEventListener("change", atualizarOpcoesDestino);

        const dataInicial = obterDataHojeISO();
        dataAtivaISO = garantirData(dataInicial);
        document.getElementById("input_data_reserva").value = dataAtivaISO;
        document.getElementById("filtro_data_consulta").value = dataAtivaISO;
        document.getElementById("filtro_tipo_consulta").value = tipoConsultaAtual;
        atualizarVisibilidadeInputsData();

        atualizarOpcoesDestino();
        atualizarInterface();
        verificarLembretes();
        setInterval(() => {
            verificarLembretes();
            atualizarEstadoBotoesPrincipais();
            renderizarMinhasReservas();
        }, 15000);