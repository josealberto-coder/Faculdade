import os
def limpar_tela():
    os.system('cls')



#------------------------------------------------------------------------------------------------------------------------------------------


def pausar():
    print()
    input('Pressione enter para continuar...')
    print()


#------------------------------------------------------------------------------------------------------------------------------------------

def mostrar_lista(lista: list):

    if len(lista) ==0:
        print()
        print('Lista vazia.')

    for i in lista:
        print(f'>> {i}')
        print()
    pausar()


#------------------------------------------------------------------------------------------------------------------------------------------





#------------------------------------------------------------------------------------------------------------------------------------------


def obter_de_acordo_tabela(conteudo, minimo, limite):

    while True:
        try:
            print()
            numero = int(input(conteudo))
            
            if numero >= minimo and numero <= limite:
                return numero
        
            else: 
                limpar_tela()
                print()
                print('Por favor digíte o número de acordo com a tabela!!')
                
                pausar()
        except:
            limpar_tela()

            print()
            print('Por favor digíte o número de acordo com a tabela!!')

            pausar()


#------------------------------------------------------------------------------------------------------------------------------------------


def Obter_inteiro(conteudo, minimo, maximo):
    while True:
        try:
            numero = int(input(conteudo))

            if numero >= minimo and numero <= maximo:
                return numero
            else:
                limpar_tela()

                print()
                print('Digíte um valor válido!!')
                print()

                pausar()
        except:
            limpar_tela()

            print()
            print('Erro!! Digíte somente números inteiros.')
            print()

            pausar()


#------------------------------------------------------------------------------------------------------------------------------------------


def obter_str(conteudo):

    while True:
        string = input(conteudo).strip()

        if string != "":
            return string
        
        else:
            limpar_tela()
            print()
            print('Digíte corretamente!!')
            print()

            pausar()




#------------------------------------------------------------------------------------------------------------------------------------------





def cadastrar_selecao(lista_selecao: list):
    print()
    nome_selecao = obter_str('Digíte o nome da seleção: ')
    print()
    nome_confederacao = obter_str('Digíte o nome da confederação: ')
    print()
    
    Grupo_ = obter_str('Digíte o grupo da seleção: ')
    print()
    
    ranking_fifa = Obter_inteiro('Digíte o rank da seleção: ',1, 50)
    print()
    
    titulos = Obter_inteiro('Digíte a quantidade de títulos: ', 0, 10)
    print()


    adicionar_selecao(lista_selecao,
                      nome_selecao,
                      nome_confederacao,
                      Grupo_, ranking_fifa,
                      titulos,)

def adicionar_selecao(lista_selecao: list,
                      nome_selecao: str,
                      nome_confederacao: str,
                      Grupo_: str,
                      ranking_fifa: int,
                      titulos: int):
    
    selecao = {}
    selecao['id'] = maior_id_selecao(lista_selecao) + 1
    selecao['nome'] = nome_selecao
    selecao['confederacao'] = nome_confederacao
    selecao['grupo'] = Grupo_
    selecao['ranking_fifa'] = ranking_fifa
    selecao['titulos'] = titulos

    lista_selecao.append(selecao)
 
    print('Seleção adicionada com sucesso!!')
    print()

    pausar()



#------------------------------------------------------------------------------------------------------------------------------------------


def maior_id_selecao(lista_selacao: list):
    maior_id = 0


    for selacao in lista_selacao:

        if selacao['id'] > maior_id:

            maior_id = selacao['id']

    
    return maior_id




#------------------------------------------------------------------------------------------------------------------------------------------




def mostrar_selecoes(lista_selecao: list):
    

    if len(lista_selecao) == 0:
        print('-Nenhuma seleção cadastrada.')

    for selecao in lista_selecao:
        
        print(f' | {selecao['nome']} |')
        print(' -------------')
        print()

    pausar()


#------------------------------------------------------------------------------------------------------------------------------------------




def buscar_selecao(lista_selecao: list):
    print()
    nome_id = obter_id_selecao('Digíte o nome da seleçaõ ou parte dela: ', lista_selecao)
    print()

    for selecao in lista_selecao:

        if nome_id == selecao['id']:
            print('X---- Essa seleção está na lista ----X')
            print()
            print(f'{selecao['nome']}')
            print()

    pausar()

    



#------------------------------------------------------------------------------------------------------------------------------------------



def ordenar_selecao(lista_selecao: list):

    menu_ordenacao_tipo = '''

--- ⚽Tipos de ordenações⚽ ---
--------------------------------

1 - Por nome.
2 - Por títulos.
3 - Por ranking.

OPÇÃO:_ '''

    print()
    opcao_ordenar = obter_de_acordo_tabela(menu_ordenacao_tipo,1, 3)
    print()

    
    menu_tipo_ordem = '''

---⚽Formas de ordenação⚽---
------------------------------

1 - Crescente.
2 - Decrescente.
OPÇÃO:_  '''

    crecent_descre = obter_de_acordo_tabela(menu_tipo_ordem, 1, 2)


    if crecent_descre == 1:

        ordenacao_selecao_crescente(lista_selecao, opcao_ordenar)

    elif crecent_descre == 2:

        ordenacao_selecao_decrescente(lista_selecao, opcao_ordenar)



def ordenacao_selecao_crescente(lista: list, opcao_ordenar: int):

    if opcao_ordenar == 1:
        
        lista_ordenada = sorted(lista, key = lambda nome: nome['nome'])
        mostrar_lista_ordenada(lista_ordenada) 


    elif opcao_ordenar == 2:

        lista_ordenada = sorted(lista, key = lambda titulos: titulos['titulos'])


        mostrar_lista_ordenada(lista_ordenada)

    elif opcao_ordenar == 3:

        lista_ordenada =sorted(lista, key = lambda rank: rank['ranking_fifa'])

        mostrar_lista_ordenada(lista_ordenada)

    limpar_tela()


def ordenacao_selecao_decrescente(lista, opcao_ordenar):

    if opcao_ordenar == 1:
        lista_ordenada = sorted(lista, key = lambda nome: nome['nome'], reverse = True)
        mostrar_lista_ordenada(lista_ordenada)
    elif opcao_ordenar == 2:
        lista_ordenada = sorted(lista, key = lambda titulo: titulo['titulos'], reverse = True)
        mostrar_lista_ordenada(lista_ordenada)
    elif opcao_ordenar == 3:
        lista_ordenada = sorted(lista, key = lambda rank: rank['ranking_fifa'], reverse = True)
        mostrar_lista_ordenada(lista_ordenada)
    limpar_tela()
    

def mostrar_lista_ordenada(lista_selecao: list):

    if len(lista_selecao) > 0:
        print(' ID   SELEÇÃO     Grupo   Ranging FIFA  Títulos ')
        for selecao in lista_selecao:

            Tabela = f'''
------------------------------------------------------
| {selecao['id']} | {selecao['nome']}    |   {selecao['grupo']}   |     {selecao['ranking_fifa']}        |   {selecao['titulos']}   |
-------------------------------------------------------'''
        
            print(Tabela)

        pausar()
    else: 
        print()
        print('Nenhuma seleção cadastrada!')
        
        pausar()


#------------------------------------------------------------------------------------------------------------------------------------------





def  filtrar_por_grupo_conf(lista_selecao: list):    
    menu_filtrar = '''

----⚽ Opções ⚽----
--------------------

1 - Grupo.
2 - Confederação.
OPÇÃO:_  '''

    print()
    opcao_filtra = obter_de_acordo_tabela(menu_filtrar, 1, 2)
    print()

    if opcao_filtra == 1:
        filtrar_via_grupo(lista_selecao)

    elif opcao_filtra == 2:
        filtrar_via_confederacao(lista_selecao)

def filtrar_via_grupo(lista_selecao: list):
    lista_grupo = []
    print()
    grupo = obter_str('Digíte o grupo da seleção: ')
    print()
    encontrou = False

    for selecao in lista_selecao:
        if grupo.upper() in (selecao['grupo']).upper():
            encontrou = True
            lista_grupo.append(selecao['nome'])

    if encontrou == True:
        print(f'Seleções do Grupo {grupo}')
        print()
        mostrar_lista(lista_grupo)
    else: 
        print()
        print('Esse gupo não possui seleção cadastrada.')
        pausar()



def filtrar_via_confederacao(lista_selecao: list):
    lista_confederacao = []
    print()
    confederacao = obter_str('Digíte a cofedederacão da seleção: ')
    print()
    encontrou = False

    for selecao in lista_selecao:
        if confederacao.upper() in (selecao['confederacao']).upper():
            encontrou = True
            lista_confederacao.append(selecao['nome'])
    if encontrou == True:
        print(f'Seleções da confederação {confederacao}')
        print()
        mostrar_lista(lista_confederacao)
    else: 
        print()
        print('Essa confederação não possui seleção cadastrada.')
        pausar()


#------------------------------------------------------------------------------------------------------------------------------------------




def cadastrar_jogador(lista_jogador, lista_selecao):
    if len(lista_selecao) > 0:
        mostrar_selecoes(lista_selecao)
        selecao_jogador = obter_id_selecao('seleção do jogador: ',lista_selecao)
        print()
        nome_jogador = obter_str('Nome do jogador:_ ')
        print()
        posicao = obter_str('Posição do jogador(Goleiro/Zagueiro/Meio/Atacante):_ ')
        print()
        idade = Obter_inteiro('Digíte a idade do jogador:_ ', 1, 100)
        print()
        gols = Obter_inteiro('Gols do jogador até agora:_ ', 0, 100)
        print()
        adicionar_jogador(lista_jogador, selecao_jogador, nome_jogador, posicao, idade, gols)
    else:
        print()
        print('Cadastre uma seleção primeiro.')

        pausar()

    

def adicionar_jogador(lista_jogador: list, selecao_jogador, nome_jogador, posicao, idade, gols):
    jogador = {}
    jogador['id'] = maior_id_jogador(lista_jogador) + 1
    jogador['nome'] = nome_jogador
    jogador['selecao_id'] = selecao_jogador
    jogador['posicao'] = posicao
    jogador['idade'] = idade
    jogador['gols'] = gols

    lista_jogador.append(jogador)
    print()
    print('Jogador Adicionado com secesso!!')

    pausar()

def maior_id_jogador(lista_jogador: list):

    maior_id = 100


    for jogador in lista_jogador:

        if jogador['id'] > maior_id:
            maior_id = jogador['id']
    return maior_id



#------------------------------------------------------------------------------------------------------------------------------------------




def mostrar_jogador(lista_jogador: list, lista_selecao: list):

    for jogador in lista_jogador:

        selecao_jogador = jogador_selecao(jogador['selecao_id'], lista_selecao)
        print(f'{jogador['nome']} --- {jogador['posicao']} --- {selecao_jogador} --- {jogador['gols']} gols')
        print()
    if len(lista_jogador) == 0:
        print('Sem jogadores cadastrados.')
        pausar()
    pausar()


def jogador_selecao(id_selecao, lista_selecao):

    for selecao in lista_selecao:

        if selecao['id'] == id_selecao:

            return selecao['nome']



#------------------------------------------------------------------------------------------------------------------------------------------





def filtrar_jogadores_posi_idade_sele(lista_jogadores, lista_selecoes):
    menu_filtar_jogador = '''

----⚽ Opções ⚽----
----------------
1 - Por posição.
2 - por idade.
3 - por seleção.

OPÇÃO:_'''

    print()
    opcao_filtrar = obter_de_acordo_tabela(menu_filtar_jogador, 1, 3)
    print()
    if opcao_filtrar == 1:
        filtrar_por_posicao(lista_jogadores)

    elif opcao_filtrar == 2:
        filtrar_por_idade(lista_jogadores)
    elif opcao_filtrar == 3:

       filtrar_por_selecao(lista_jogadores, lista_selecoes)



def filtrar_por_posicao(lista_jogadores):
    print()
    posicao = obter_str('Digíte a posição do jogador(Goleiro/Zagueiro/Atacante/Meio): ')
    print()
    encontrou =False

    for jogador in lista_jogadores:
        if posicao.upper() in (jogador['posicao']).upper():
            encontrou = True
            print(f'--> {jogador['nome']}')
            print()

    if encontrou == False:
        print()
        print('Nenhum jogador cadastrado nessa posição.')

    pausar()



def filtrar_por_idade(lista_jogadores):

    while True:
        idade_mini = Obter_inteiro('Digíte a idade mínima: ',1, 100)
        print()
        idade_maxima = Obter_inteiro('Digíte a idade máxima: ', 1, 100)
        print()

        if obter_faixa_min_max(idade_mini, idade_maxima):
            mostrar_jogador_idade(idade_mini, idade_maxima, lista_jogadores)
            break
        else:   
            print('Digíte corretamente!! O número máximo não pode utrapassar o mínimo.')



def obter_faixa_min_max(min, max):

    if max >= min:
        return True
    
    else:
        return False
    

def mostrar_jogador_idade(min, max, lista_jogadores):
    encontrou = False
    
    for jogador in lista_jogadores:

        if jogador['idade'] >= min and jogador['idade'] <= max:
            encontrou = True   
            print(f'{jogador['idade']} --> {jogador['nome']}')
            print()

    if encontrou == False:
        print()
        print('Nenhum jogador cadastrado nessa faixa etária.')

    pausar()



def filtrar_por_selecao(lista_jogadores, lista_selecoes):
    mostrar_selecoes(lista_selecoes)
    encontrou = False
    id_selecao = obter_id_selecao('Digíte o nome da seleção:_ ',lista_selecoes)

    for jogador in lista_jogadores:
            if jogador['selecao_id'] == id_selecao:
                encontrou = True
                print(f'--> {jogador['nome']}')
                print()

    if encontrou == False:
        print()
        print('Nenhum jogador cadastrado nessa seleção.')

    pausar()



#------------------------------------------------------------------------------------------------------------------------------------------





def ordenar_jogador_idade_gols(lista_jogadores):
    menu_ordenar_jogador ='''

-----⚽ Opções ⚽-----
------------------
1 - Por idade.
2 - Por nome.
3 - Por gols.
OPÇÕES:_  '''

    print()
    opcao_oredenar_jogador = obter_de_acordo_tabela(menu_ordenar_jogador, 1, 3)
    print()

    if opcao_oredenar_jogador == 1:
        ordenar_por_idade(lista_jogadores)

    elif opcao_oredenar_jogador == 2:
        ordenar_por_nome(lista_jogadores)

    elif opcao_oredenar_jogador == 3:
        ordenar_por_gol(lista_jogadores)




def ordenar_por_idade(lista_jogadores):
    menu_tipo_cres_descre = '''

---⚽ Tipo de ordenação ⚽ ---
1 - Crescente.
2 - Drescente.
OPÇÃO:_  '''
    tipo_ordenacao = obter_de_acordo_tabela(menu_tipo_cres_descre, 1, 2)

    if tipo_ordenacao == 1:
        lista_ordenada = sorted(lista_jogadores, key= lambda idade: idade['idade'] )
        mostrar_oredenacao(lista_ordenada, 'idade')

    elif tipo_ordenacao == 2:
        lista_ordenada = sorted(lista_jogadores, key= lambda idade: idade['idade'], reverse = True )
        mostrar_oredenacao(lista_ordenada, 'idade')


def ordenar_por_nome(lista_jogadores):
    menu_tipo_cres_descre = '''

---⚽ Tipo de ordenação ⚽---
1 - Crescente.
2 - Drescente.
OPÇÃO:_'''

    tipo_ordenacao = obter_de_acordo_tabela(menu_tipo_cres_descre, 1, 2)

    if tipo_ordenacao == 1:
        lista_ordenada = sorted(lista_jogadores, key= lambda nome: nome['nome'])
        mostrar_oredenacao(lista_ordenada, 'id')

    elif tipo_ordenacao == 2:
        lista_ordenada = sorted(lista_jogadores, key= lambda nome: nome['nome'], reverse= True)
        mostrar_oredenacao(lista_ordenada, 'id')




def ordenar_por_gol(lista_jogadores):
    menu_tipo_cres_descre = '''

---⚽ Tipo de ordenação ⚽---
1 - Crescente.
2 - Drescente.
-->: '''
    tipo_ordenacao = obter_de_acordo_tabela(menu_tipo_cres_descre, 1, 2)

    if tipo_ordenacao == 1:

        lista_ordenada = sorted(lista_jogadores, key= lambda gol: gol['gols'])
        mostrar_oredenacao(lista_ordenada, 'gols')

    elif tipo_ordenacao == 2:
        lista_ordenada = sorted(lista_jogadores, key= lambda gol: gol['gols'], reverse= True)
        mostrar_oredenacao(lista_ordenada, 'gols')

        


        


def mostrar_oredenacao(lista_ordenada, objeto):

    for jogador in lista_ordenada:
        print(f'{jogador[objeto]} -- {jogador['nome']}')
        print()

    if len(lista_ordenada) == 0:
        print()
        print('Nenhuma seleção cadastrada.')
        pausar()
    pausar()



#------------------------------------------------------------------------------------------------------------------------------------------



def  gerar_lista_nomes_jogadores(lista_jogadores: list):
    lista_nomes = []
    for jogador in lista_jogadores:

        lista_nomes.append(jogador['nome'])
    mostrar_lista(lista_nomes)


#------------------------------------------------------------------------------------------------------------------------------------------
    

def lista_jogador_por_n_gols(lista_jogador):
    n_gols = Obter_inteiro('Digíte a quantidade mínima de gols: ', 0, 100)
    print()
    encontrou = False

    for jogador in lista_jogador:
        if jogador['gols'] >= n_gols:
            encontrou = True
            print(f'-{jogador['nome']} -- Gols: {jogador['gols']} -- {jogador['posicao']} ')
            print()
    
    if len(lista_jogador) == 0:
        print()
        print('Nenhum jogador cadastrado.')
        pausar()

    if encontrou == False:
        print()
        print('Nenhum jogador encontado')
        pausar()
    elif encontrou == True:
        pausar()


#------------------------------------------------------------------------------------------------------------------------------------------



def total_gols_media_idade(lista_jogadores: list, lista_selecao: list):
    soma_idade = 0
    total_jogadores = 0
    media_idade = 0
    gols = 0
    encontrou = False

    id_selecao = obter_id_selecao('Digíte o nome da seleção: ', lista_selecao)
    print()
    nome_selecao = obter_selecao_via_id(lista_selecao, id_selecao)

    for jogador in lista_jogadores:
        if jogador['selecao_id'] == id_selecao:
            encontrou = True
            soma_idade += jogador['idade']
            total_jogadores += 1        
            gols += jogador['gols']
    if encontrou == True:
        media_idade = soma_idade/total_jogadores
        print(f'SELEÇÃO: {nome_selecao}')
        print()
        print(f'  - Total de jogadores: {total_jogadores}')
        print(f'  - Total de gols do elenco: {gols}')
        print(f'  - Média de idade: {media_idade}')
        print()
        pausar()
    else:
        print()
        print('Nenhum jogador cadastrado nessa seleção.')
        pausar()



def obter_selecao_via_id(lista_selecao, id_):

    for selecao in lista_selecao:
        if id_ == selecao['id']:
            nome_selecao = selecao['nome']
            return nome_selecao


#------------------------------------------------------------------------------------------------------------------------------------------



def artilheiro_da_copa_jogador(lista_jogadores):
    nome = ' '
    gols_maior = 0

    for jogador in lista_jogadores:
        if jogador['gols'] > gols_maior:

            gols_maior  = jogador['gols']

            nome = jogador['nome']
    if len(lista_jogadores) > 0:
        print('--- Artiheiro ---')
        print()
        print(f'NOME: {nome}')
        print()
        print(f'GOLS: {gols_maior}')
        pausar()
    else: 
        print()
        print('Nenhum jogador cadastrado.')

        pausar()


#------------------------------------------------------------------------------------------------------------------------------------------



def cadastrar_partida(lista_partidas, lista_selecao):

    if len(lista_selecao) > 0:
        mostrar_selecoes(lista_selecao)
        print()
        id_selecao_casa = obter_id_selecao('Digíte o nome da seleção casa: ', lista_selecao)
        print()
        gols_casa_sele = Obter_inteiro('Digíte a quantidade de gols: ',0, 100)

        mostrar_selecoes(lista_selecao)
        print()
        id_selecao_fora = obter_id_selecao('Digíte o nome da seleção fora: ', lista_selecao)

        print()
        gols_fora_sele = Obter_inteiro('Digíte a quantidade de gols: ', 0, 100)
        print()
        fase = obter_str('Digíte a fase: ')
        print()
        adicinar_partida(lista_partidas,
                         id_selecao_casa,
                         gols_casa_sele,
                         id_selecao_fora,
                         gols_fora_sele,
                         fase)
    else:
        print('Nenhuma seleção cadastrada.')



def obter_id_selecao(conteudo: str, lista_selecao: list):
    while True:

        if len(lista_selecao) > 0:
            selecao = obter_str(conteudo)

            for selec in lista_selecao:
                if selecao.upper() in (selec['nome']).upper():
                    return selec['id']
            print()
            print('Seleção não encontrada!')
        else:
            print()
            print('Nenhuma seleção cadastradas')
            break

        


def adicinar_partida(lista_partidas, id_selecao_casa, gols_casa_sel, id_selecao_fora, gols_fora_sele, fase):
    partida = {}
    partida['id'] = maior_id_partida(lista_partidas) + 1
    partida['id_selecao_casa'] = id_selecao_casa
    partida['id_selecao_fora'] = id_selecao_fora
    partida['gols_casa'] = gols_casa_sel
    partida['gols_fora'] = gols_fora_sele
    partida['fase'] = fase

    lista_partidas.append(partida)
    print()
    print('Partida salva com sucesso!!')
    pausar()
    

def maior_id_partida(lista_partidas):
    maior = 5000

    for partida in lista_partidas:
        if partida['id'] > maior:
            maior = partida['id']
    return maior



#------------------------------------------------------------------------------------------------------------------------------------------




def Mostrar_partida(lista_partidas, lista_selecao):

    if len(lista_partidas) >0:
        for partida in lista_partidas:
            nome_selec_casa = obter_nome_casa_fora(partida, lista_selecao, 'id_selecao_casa' )
            nome_selec_fora = obter_nome_casa_fora(partida, lista_selecao, 'id_selecao_fora')

            print(f'{nome_selec_casa} - {partida['gols_casa']}X{partida['gols_fora'] } - {nome_selec_fora} --- ({partida['fase']})')
            print()
        pausar()
    else: 
        print()
        print('Nenhuma partida cadastrada')

        pausar()
    

   
def obter_nome_casa_fora(partida, lista_selecao, casa_fora):
    nome = ''

    for selecao in lista_selecao:
        if partida[casa_fora] == selecao['id']:
            nome = selecao['nome'] 
    return nome



#------------------------------------------------------------------------------------------------------------------------------------------




def calcular_estatisticas(lista_partidas, lista_selecao):

    if len(lista_partidas) > 0:
        mostrar_grupos(lista_selecao)
        print()
        grupo = obter_str('Digíte o grupo: ')
        print()
        lista_selecao_por_grupo = listar_selecao_por_grupos(grupo, lista_selecao)
        lista_calculada_saldo_pontos = calcular_saldo_pontos(lista_selecao_por_grupo, lista_partidas)

        mostrar_pontos_saldo(grupo, lista_calculada_saldo_pontos)
    else:
        print()
        print('Nenhuma partida cadastrada.')

        pausar()



def mostrar_grupos(lista_selecao):
    lista_grupos = []

    for selecao in lista_selecao:
        
        if selecao['grupo'] not in lista_grupos:
            lista_grupos.append(selecao['grupo'])

    print('--- Grupos disponíveis ---')
    print()
    mostrar_lista(lista_grupos)



    
def listar_selecao_por_grupos(grupo, lista_selecao):
    lista_selecao_por_grupo = []

    for selecao in lista_selecao:

        if grupo.upper() in (selecao['grupo']).upper():
            lista_selecao_por_grupo.append(selecao)

    return lista_selecao_por_grupo



def mostrar_pontos_saldo(grupo, lista_calculada_saldo_pontos):

    if len(lista_calculada_saldo_pontos) > 0:
        print(F' -- SELEÇÕES DO GRUPOS --- {grupo} ---')
        print()
        for selecao in lista_calculada_saldo_pontos:
            print(f'{selecao['nome']} -- Gols marcados: {selecao['gols_marcados']} -- Derrotas: {selecao['derrota']} -- vitórias: {selecao['vitoria']} -- Empate:{selecao['empate']} -- Saldo: {selecao['saldo']} -- Pontos: {selecao['pontos']} ')
            print()
        pausar()

    else:
        print()
        print('Não há seleções cadastradas nesse grupo.')

        pausar()

    

def calcular_saldo_pontos(lista_selecao_por_grupo: list, lista_partidas: list):
    lista = []
    for selecao in lista_selecao_por_grupo:
        estatistica = {'nome': selecao['nome'], 'gols_marcados': 0, 'gols_sofridos': 0, 'empate': 0, 'vitoria': 0, 'derrota': 0, 'saldo': 0, 'pontos': 0}
        
        for partida in lista_partidas:

            if (selecao['id'] == partida['id_selecao_casa']) and (partida['fase'].upper() in ('GRUPOS')):
                calcular_estatisca_casa(partida, estatistica)
            
            
            elif (selecao['id'] == partida['id_selecao_fora']) and (partida['fase'].upper() in ('GRUPOS')):
                calcular_estatisca_fora(partida, estatistica)

        
        estatistica['saldo'] = estatistica['gols_marcados'] - estatistica['gols_sofridos']


        
        
        lista.append(estatistica)   

    lista_ordenada = sorted(lista, key = lambda x: (x['pontos'], x['saldo']), reverse = True)
    return lista_ordenada
                
        
def calcular_estatisca_casa(partidas, estistica):

    estistica['gols_marcados'] += partidas['gols_casa']
    estistica['empate'] += empates(partidas['gols_casa'], partidas['gols_fora'])
    estistica['vitoria'] += vitorias(partidas['gols_casa'], partidas['gols_fora'])
    estistica['derrota']+= derrotas(partidas['gols_casa'], partidas['gols_fora'])
    estistica['gols_sofridos'] += partidas['gols_fora']

    estistica['pontos'] += obter_pontos(partidas['gols_casa'],partidas['gols_fora'])



def calcular_estatisca_fora(partidas, estistica):

    estistica['gols_marcados'] += partidas['gols_fora']
    estistica['empate'] += empates(partidas['gols_fora'], partidas['gols_casa'])
    estistica['vitoria'] += vitorias(partidas['gols_fora'], partidas['gols_casa'])
    estistica['derrota']+= derrotas(partidas['gols_fora'], partidas['gols_casa'])
    estistica['gols_sofridos'] += partidas['gols_casa']

    estistica['pontos'] += obter_pontos(partidas['gols_fora'],partidas['gols_casa'])




def derrotas(gols_marcados, gols_sofridos):
    if gols_sofridos > gols_marcados:
        return 1
    else: 
        return 0
    
def vitorias(gols_marcados, gols_sofridos):
    if gols_sofridos < gols_marcados:
        return 1
    else: 
        return 0
    
def empates(gols_marcados, gols_sofridos):
    if gols_sofridos == gols_marcados:
        return 1
    else: 
        return 0



def obter_pontos(gols_marcado,gols_sofridos):

    if gols_marcado > gols_sofridos:
        return 3
    
    elif gols_sofridos == gols_marcado:
        return 1
    
    elif gols_sofridos > gols_marcado:
        return 0




#------------------------------------------------------------------------------------------------------------------------------------------


def total_gols_media_toda_copa(lista_partidas: list):
    total_gols = 0
    if len(lista_partidas) > 0:

        for partida in lista_partidas:
            total_gols += partida['gols_casa'] + partida['gols_fora']

        media = total_gols / len(lista_partidas)

        print('-- Toda copa --')
        print()
        print(f'Toatal de gols: {total_gols}')
        print(f'Média de gols: {media}')

        pausar()
        



def lista_partida_via_fase(lista_partidas: list, lista_selecao: list):
    lista = []

    fase = obter_str('Digíte a fase:_ ')
    print()

    for partida in lista_partidas:

        if fase.upper() in partida['fase'].upper():
            lista.append(partida)

    Mostrar_partida(lista, lista_selecao)




















# Salvar e carregar lista(seleção)


def salvar_selecao(selecao: list, local: str):

    arquivo = open(local, 'w', encoding= "utf-8")

    for dic in selecao:

        linha = montar_lista(dic)

        arquivo.write(linha + '\n')

    arquivo.close()




def montar_lista(dic):

    valores = [str(dic['id']), dic['nome'], dic['confederacao'], dic['grupo'], str(dic['ranking_fifa']), str(dic['titulos'])]

    return ';'.join(valores)






def carregar_lista_selecao(local):

    selacao = []

    arquivo = open(local,'r', encoding = "utf-8")


    for linha in arquivo:
        linha = linha.strip()

        if linha == '':
            continue

        selacao.append(montar_dic_linha(linha))

    arquivo.close()


    return selacao

    

def montar_dic_linha(linha):

    partes = linha.split(';')

    valores = {
        'id': int(partes[0]),
        'nome': partes[1],
        'confederacao': partes[2],
        'grupo': partes[3],
        'ranking_fifa': int(partes[4]),
        'titulos': int(partes[5]) }
    


    return valores








# Salvar e carregar lista(Jogador).

def salvar_lista_jogador(lista_jogador, local):

    arquivo = open(local, 'w', encoding= "utf-8")

    for jogador in lista_jogador:

        linha = montar_linha_jogador(jogador)

        arquivo.write(linha + '\n')

    arquivo.close()

    


def montar_linha_jogador(jogador):

    valores = [str(jogador['id']),
               (jogador['nome']),
               str(jogador['selecao_id']),
               jogador['posicao'],
               str(jogador['idade']),
               str(jogador['gols'])]

    return ';'.join(valores)


def ler_lista_jogador(local):

    jogadores = []

    arquivo = open(local, 'r', encoding= 'utf-8')

    for linha in arquivo:

        linha = linha.strip()

        if linha == '':
            continue

        jogadores.append(montar_dic_jogador(linha))


    arquivo.close()

    return jogadores


def montar_dic_jogador(linha):

    partes = linha.split(';')



    valores = {'id':int(partes[0]),
               'nome': partes[1],
               'selecao_id': int(partes[2]),
               'posicao': partes[3],
               'idade': int(partes[4]),
               'gols': int(partes[5])}
    

    return valores






# salvar e carregar lista(partidas).


def salvar_lista_partida(lista_partida: list, local):

    arquivo = open(local, 'w', encoding = 'utf-8')


    for partida in lista_partida:

        linha = montar_linha_partida(partida)

        arquivo.write(linha + '\n')

    arquivo.close()



def montar_linha_partida(partida):

    valores = [str(partida['id']),
               str(partida['id_selecao_casa']),
               str(partida['id_selecao_fora']),
               str(partida['gols_casa']),
               str(partida['gols_fora']),
               (partida['fase'])]
    

    return ';'.join(valores)



def carregar_lista_partida(local):

    lista = []

    arquivo = open(local, 'r', encoding = 'utf-8')

    for linha in arquivo:

        linha = linha.strip()

        dicinario = montar_dic(linha)

        lista.append(dicinario)

    return lista



def montar_dic(linha):

    partes = linha.split(';')

    valores = {'id': int(partes[0]),
               'id_selecao_casa': int(partes[1]),
               'id_selecao_fora': int(partes[2]),
               'gols_casa': int(partes[3]),
               'gols_fora': int(partes[4]),
               'fase': partes[5]}
    
    return valores
