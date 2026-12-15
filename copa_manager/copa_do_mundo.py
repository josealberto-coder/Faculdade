from copa_funcoes import obter_de_acordo_tabela
from copa_funcoes import cadastrar_selecao
from copa_funcoes import mostrar_selecoes
from copa_funcoes import buscar_selecao
from copa_funcoes import ordenar_selecao
from copa_funcoes import  salvar_selecao
from copa_funcoes import carregar_lista_selecao
from copa_funcoes import filtrar_por_grupo_conf


from copa_funcoes import cadastrar_jogador
from copa_funcoes import mostrar_jogador
from copa_funcoes import filtrar_jogadores_posi_idade_sele
from copa_funcoes import ordenar_jogador_idade_gols
from copa_funcoes import salvar_lista_jogador
from copa_funcoes import ler_lista_jogador
from copa_funcoes import  gerar_lista_nomes_jogadores
from copa_funcoes import lista_jogador_por_n_gols
from copa_funcoes import total_gols_media_idade
from copa_funcoes import artilheiro_da_copa_jogador


from copa_funcoes import cadastrar_partida
from copa_funcoes import Mostrar_partida
from copa_funcoes import calcular_estatisticas
from copa_funcoes import salvar_lista_partida
from copa_funcoes import carregar_lista_partida
from copa_funcoes import limpar_tela
from copa_funcoes import total_gols_media_toda_copa
from copa_funcoes import lista_partida_via_fase













def main():

    lista_partidas = carregar_lista_partida('partidas.txt')

    lista_jogadores = ler_lista_jogador('jogadores.txt')

    lista_selecao = carregar_lista_selecao('selecao.txt')





    while True:
        
        limpar_tela()
        selecoes_cadastradas = len(lista_selecao)
        jogadores_cadastrados = len(lista_jogadores)
        partidas_cadastradas = len(lista_partidas)


        



        
        menu = f'''
=============================================================
              ⚽ COPA MANAGER 2026 - FIFA ⚽
=============================================================
Status: {selecoes_cadastradas} Seleções | {jogadores_cadastrados} Jogadores | {partidas_cadastradas} Partidas

----- SELEÇÕES ----
1 - cadastrar seleção
2 - Listar seleções
3 - Buscar selação
4 - Ordenar seleções...
5- Filtrar seleções...


---- JOGADORES ----
6 - cadastrar jogador
7 - mostrar jogador
8 - Filtrar jogadores...
9 - Ordenar jogadores...
10 - Gerar lista dos nomes(map)
11 - Atacantes que marcaram n gols(filter).
12 - Total de gols e média de idade(reduce)
13 - Jogador com mais gols.


---- PARTIDAS ----
14 - Cadastrar partida.
15 - Mostrar partidas.
16 - Mostrar grupo(classificação).
17 - Total de gols da copa/média(reduce)
18 - Listar partidas de determinada fase.


---- SISTEMA ----
20 - Zerar tudo.
0 - Sair
=============================================================
Escolha a opção:_ '''
        








        print()
        opcao = obter_de_acordo_tabela(menu,0, 30)
        print()


        if opcao == 1:
            limpar_tela()

            cadastrar_selecao(lista_selecao)



        elif opcao == 2:
            limpar_tela()
            mostrar_selecoes(lista_selecao)


        
        elif opcao == 3:
            limpar_tela()

            buscar_selecao(lista_selecao)


        elif opcao == 4:
            limpar_tela()
            ordenar_selecao(lista_selecao)


        elif opcao == 5:
            limpar_tela()

            filtrar_por_grupo_conf(lista_selecao)


        elif opcao == 6:
            limpar_tela()
            
            cadastrar_jogador(lista_jogadores, lista_selecao)

        elif opcao == 7:
            limpar_tela()

            mostrar_jogador(lista_jogadores, lista_selecao)
            

        elif opcao == 8:
            limpar_tela()

            filtrar_jogadores_posi_idade_sele(lista_jogadores,lista_selecao)

        elif opcao == 9:
            limpar_tela()

            ordenar_jogador_idade_gols(lista_jogadores)


        elif opcao == 10:
            limpar_tela()

            gerar_lista_nomes_jogadores(lista_jogadores)


        elif opcao == 11:
            limpar_tela()

            lista_jogador_por_n_gols(lista_jogadores)

        elif opcao == 12:
            limpar_tela()

            total_gols_media_idade(lista_jogadores, lista_selecao)


        elif opcao == 13:
            limpar_tela()

            artilheiro_da_copa_jogador(lista_jogadores)


        elif opcao == 14:
            limpar_tela()


            cadastrar_partida(lista_partidas,lista_selecao)

        elif opcao == 15:
            limpar_tela()

            Mostrar_partida(lista_partidas, lista_selecao)

        elif opcao == 16:
            limpar_tela()

            calcular_estatisticas(lista_partidas, lista_selecao)

        elif opcao == 17:
            limpar_tela()

            total_gols_media_toda_copa(lista_partidas)

        elif opcao == 18:
            limpar_tela()

            lista_partida_via_fase(lista_partidas, lista_selecao)




        elif opcao == 20:

            lista_selecao.clear()
            lista_jogadores.clear()
            lista_partidas.clear()



        elif opcao == 0:
            salvar_lista_jogador(lista_jogadores, 'jogadores.txt')

            salvar_selecao(lista_selecao, 'selecao.txt')

            salvar_lista_partida(lista_partidas, 'partidas.txt')

            print('Listas salvas com secesso!!')


            break


main()