import os


def main():
    #[ingresso, duração, propriedade, t-n]

    tarefas = [[5, 10, 4, "T1"],[15, 30, 2, "T2"], [10, 20, 1, "T3"], [0, 40, 3, "T4"]]

    srtf(tarefas)










def srtf(tarefas):
    restante = [t[1] for t in tarefas]
    conclusao = [0, 0, 0, 0]
    tempo = 0
    concluidas = 0

    while concluidas < len(tarefas):
        escolhida  = -1
        menor = float("inf")

        for i, t in enumerate(tarefas):
            if t[0] <= tempo and restante[i] > 0 and restante[i] < menor:
                menor = restante[i]
                escolhida = i


        if escolhida == -1: 
                tempo +=1
                continue

        restante[escolhida] -= 1
        tempo += 1

        if restante[escolhida] == 0:
            conclusao[escolhida] = tempo
            concluidas += 1

    for i, t in enumerate(tarefas):
        nome = t[3]
        duracao = t[1]
        tem_vida = conclusao[i] - t[0]
        espera = tem_vida - duracao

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
                







def pausar(): 
    input("Pressione enter para continuar...")

main()