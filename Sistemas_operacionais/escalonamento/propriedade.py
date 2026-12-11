def main():

    #[ingresso, duração, propriedade, t-n]
    
    tarefas = [[5, 10, 4, "T1"],[15, 30, 2, "T2"], [10, 20, 1, "T3"], [0, 40, 3, "T4"]]

    propriedade(tarefas)








def propriedade(tarefas):
    restante = [t[1] for t in tarefas]
    propriedade = [p[2] for p in tarefas]

    conclusao = [0] * len(tarefas)
    tempo = 0
    concluidos = 0

    while concluidos < len(tarefas):
        escolhido = -1
        maior = 0

        for i, t in enumerate(tarefas):
            if t[0] <= tempo and restante[i] > 0 and propriedade[i] > maior:
                maior = propriedade[i]
                escolhido = i

        if escolhido == -1:
            tempo += 1
            continue

        restante[escolhido] -=1
        tempo +=1


        if restante[escolhido] == 0:
            conclusao[escolhido] = tempo
            concluidos +=1

    Vida_total = 0
    espera_total = 0
    for i, t in enumerate(tarefas):
        nome = t[3]
        ingresso = t[0]
        duracao = t[1]
        propriedade = t[2]
        temp_vida = conclusao[i] - ingresso
        espera = temp_vida - duracao
        Vida_total += temp_vida
        espera_total +=espera
        print(
            
f'''
{nome}:
Ingresso: {ingresso}
Duração: {duracao}
Tempo de vida: {temp_vida}
Tempo de espera: {espera}
Tempo de conclusão: {conclusao[i]}
Propriedade: {propriedade}\n
''')

    print(f''' 
Média:
Vida -> {Vida_total/len(tarefas)}
Espera -> {espera_total/len(tarefas)}
''')




















main()