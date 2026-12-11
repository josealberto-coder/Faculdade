def main():
    #[ingresso, duração, propriedade, t-n]
    tarefas = [[5, 10, 4, "T1"], [15, 30, 2, "T2"], [10, 20, 1, "T3"], [0, 40, 3, "T4"]]
    quantum = 15
    troca_contexto = 4
    round_robin(tarefas, quantum, troca_contexto)






def round_robin(tarefas, quantum, troca_contexto):
    restante = [t[1] for t in tarefas]
    conclusao = [0] * len(tarefas)
    fila = []
    tempo = 0
    concluidos = 0
    ultima_tarefa = None
    ordem_chegada = sorted(range(len(tarefas)), key=lambda idx: tarefas[idx][0])

    while concluidos < len(tarefas):
        for i in ordem_chegada:
            if tarefas[i][0] <= tempo and restante[i] > 0 and i not in fila:
                fila.append(i)

        if len(fila) == 0:
            tempo +=1
            continue

        atual = fila.pop(0)
        if ultima_tarefa is not None and ultima_tarefa != atual:
            tempo += troca_contexto
            for i in ordem_chegada:
                if tarefas[i][0] <= tempo and restante[i] > 0 and i not in fila and i != atual:
                    fila.append(i)


        passo = min(quantum, restante[atual])
        restante[atual] -= passo
        tempo += passo
        ultima_tarefa = atual

        for i in ordem_chegada:
            if tarefas[i][0] <= tempo and restante[i] > 0 and i not in fila and i != atual:
                fila.append(i)

        if restante[atual] == 0:
            conclusao[atual] = tempo
            concluidos += 1

        else:
            fila.append(atual)

    vida_total = 0
    espera_total = 0
    for i, t in enumerate(tarefas):
        nome = t[3]
        duracao = t[1]
        tem_vida = conclusao[i] - t[0]
        espera = tem_vida - duracao
        vida_total += tem_vida
        espera_total += espera

        print(
f'''
{nome}:
Ingresso: {t[0]}
Duração: {duracao}
Tempo de vida: {tem_vida}
Tempo de espera: {espera}
Tempo de conclusão: {conclusao[i]}
Propriedade: {t[2]}

''')
    print(f''' 
Média:
Vida -> {vida_total/len(tarefas)}
Espera -> {espera_total/len(tarefas)}
''')





main()