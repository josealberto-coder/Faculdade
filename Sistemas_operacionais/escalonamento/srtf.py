import os

def main():

    quantidade = obterInteiro("Digíte a quantidade de tempo: \n")

    tarefas = obterTarefas(quantidade) 

    print(tarefas)






















def obterTarefas(quantidade):
    n = 1

    tempos = []

    for t in range(quantidade):
        ingresso = obterInteiro(f"Digíte o tempo de ingresso da tarefa-{n}:\n")

        duracao = obterInteiro(f"Digíte a tempo da tarefa-{n}\n")
        
        propridade = obterInteiro(f"Digíte a propridade da tarefa-{n}\n")

        tempo = [ingresso, duracao, propridade, f"T{n}"]

        tempos.append(tempo)
        n += 1

    return tempos



def obterInteiro(conteudo):


    while True:
        
        try:
            numero= int(input(conteudo))

            if(numero >= 0):
               
                return numero
    
            else:
                print("Digíte um número inteiro positivo\n")
                pausar()
                limpar()

                
        except: 
            print("Valor inválido\n")
            pausar()
            limpar()

def pausar(): 
    input("Pressione enter para continuar...")

def limpar():

    os.system("cls")



main()