"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Jogador {
    _id;
    _nome;
    _vida;
    _focaAtaque;
    constructor(id, nome, vida, ataque) {
        this._id = id;
        this._nome = nome;
        this._vida = vida;
        this._focaAtaque = ataque;
    }
    get obter_id() {
        return this._id;
    }
    get obter_nome() {
        return this._nome;
    }
    get obter_vida() {
        return this._vida;
    }
    get obter_foca() {
        return this._focaAtaque;
    }
    atacar(adversario) {
        if (this.estarVivo) {
            adversario.receberDano(this._focaAtaque);
        }
    }
    receberDano(valor) {
        if (this.EhPositivo(valor)) {
            if ((this._vida - valor) <= 0) {
                this._vida = 0;
            }
            else {
                this._vida -= valor;
            }
        }
    }
    get estarVivo() {
        return this._vida > 0;
    }
    recuperarVida(valor) {
        if (this.EhPositivo(valor)) {
            if (this._vida + valor <= 100) {
                this._vida += valor;
            }
            else {
                this._vida = 100;
            }
        }
    }
    EhPositivo(valor) {
        return valor > 0;
    }
}
class Guerreiro extends Jogador {
    _bonusAtaque;
    constructor(id, nome, vida, ataque, bonus) {
        super(id, nome, vida, ataque);
        this._bonusAtaque = this.bonusAtaque(bonus);
    }
    bonusAtaque(valor) {
        if (valor >= 0) {
            return valor;
        }
        else {
            return 0;
        }
    }
    set bonusaAtaque(valor) {
        if (this.EhPositivo(valor)) {
            this._bonusAtaque += valor;
        }
    }
    get ObtebonusAtaque() {
        return this._bonusAtaque;
    }
    atacar(adversario) {
        if (this.estarVivo) {
            super.atacar(adversario);
            adversario.receberDano(this._bonusAtaque);
        }
    }
}
class Mago extends Jogador {
    _mana;
    constructor(id, nome, vida, ataque, mana) {
        super(id, nome, vida, ataque);
        this._mana = this.mana(mana);
    }
    mana(valor) {
        if (valor > 0 && valor <= 100) {
            return valor;
        }
        else {
            return 0;
        }
    }
    obterMana() {
        return this._mana;
    }
    atacar(adversario) {
        if (this.estarVivo) {
            if (this._mana >= 10) {
                adversario.receberDano(this.obter_foca * 2);
                this._mana -= 10;
            }
            else {
                super.atacar(adversario);
            }
        }
    }
    recuperarMana(valor) {
        if (super.EhPositivo(valor)) {
            if (this._mana + valor > 100) {
                this._mana = 100;
            }
            else {
                this._mana += valor;
            }
        }
    }
}
class Jogo {
    _Jogadores = [];
    incluir(jogador) {
        if (this.verificarId(jogador.obter_id)) {
            return false;
        }
        else {
            this._Jogadores.push(jogador);
            return true;
        }
    }
    verificarId(id) {
        for (let jogador of this._Jogadores) {
            if (jogador.obter_id == id) {
                return true;
            }
        }
        return false;
    }
    consultarId(id) {
        for (let jogador of this._Jogadores) {
            if (jogador.obter_id == id) {
                return jogador;
            }
        }
        return null;
    }
    excluirJogador(id) {
        if (this.verificarId(id)) {
            let indice = this._Jogadores.indexOf(this.consultarId(id));
            for (let i = indice; i < (this._Jogadores.length - 1); i++) {
                this._Jogadores[i] = this._Jogadores[i + 1];
            }
            this._Jogadores.pop();
            return true;
        }
        else {
            return false;
        }
    }
    batalhar(idAtacante, idAdversario) {
        let atacante = this.consultarId(idAtacante);
        let adversario = this.consultarId(idAdversario);
        if (atacante?.estarVivo && adversario?.estarVivo && atacante != adversario) {
            atacante.atacar(adversario);
        }
    }
    ContarJogadoresVivos() {
        let total = 0;
        for (let jogador of this._Jogadores) {
            if (jogador.estarVivo) {
                total += 1;
            }
        }
        return total;
    }
    listarJogadoresVivos() {
        let lista = [];
        for (let jogador of this._Jogadores) {
            if (jogador.estarVivo) {
                lista.push(jogador);
            }
        }
        return lista;
    }
    recuperarMana(id, valor) {
        let jogador = this.consultarId(id);
        if (jogador instanceof Mago) {
            jogador.recuperarMana(valor);
        }
    }
    consultarMaiforte() {
        if (this.ContarJogadoresVivos() > 0) {
            let maior = null;
            let forca = 0;
            for (let jogador of this._Jogadores) {
                if (jogador.obter_foca > forca) {
                    maior = jogador;
                    forca = jogador.obter_foca;
                }
            }
            return maior;
        }
        else {
            return null;
        }
    }
    listarjogadores() {
        for (let jogador of this._Jogadores) {
            console.log(`
Nome: ${jogador.obter_nome}
ID: ${jogador.obter_id}`);
        }
    }
}
const jogo = new Jogo();
const j1 = new Jogador(1, "arthur", 100, 15);
const j2 = new Guerreiro(2, "thor", 100, 20, 10);
const j3 = new Mago(3, "merlin", 100, 15, 20);
jogo.incluir(j1);
jogo.incluir(j2);
jogo.incluir(j3);
jogo.batalhar(1, 2);
console.log(`Thor_vida: ${j2.obter_vida}\n`);
jogo.batalhar(2, 3);
console.log(`Merlin_vida: ${j3.obter_vida}\n`);
jogo.batalhar(3, 1);
console.log(`Arthur_vida: ${j1.obter_vida}\n`);
jogo.batalhar(3, 1);
console.log(`Arthur_vida: ${j1.obter_vida}\n`);
jogo.batalhar(3, 1);
console.log(`Arthur_vida: ${j1.obter_vida}\n`);
jogo.batalhar(2, 1);
console.log(`Arthur_vida: ${j1.obter_vida}\n`);
jogo.batalhar(1, 2);
console.log(`Thor_vida: ${j2.obter_vida}\n`);
jogo.recuperarMana(2, 50);
console.log(jogo.ContarJogadoresVivos());
console.log(jogo.listarJogadoresVivos());
jogo.recuperarMana(3, 30);
console.log(jogo.consultarMaiforte(), "\n");
const j4 = new Jogador(2, "Super", 100, 10);
jogo.incluir(j4);
jogo.listarjogadores();
jogo.recuperarMana(2, 50);
console.log(jogo.listarJogadoresVivos());
/*
1- Por que elas são classes filhas da superclasse Jogador, ou seja, elas herdaram as características da classe Jogador.
2- A classe Guerreiro não pode acessar diretamente o atributo _forcaAtaque da superclasse, porque esse atributo é privado, ou seja, somente a própria classe pode acessar
3- A diferença entre this._focaAtaque e this.forcaAtaque é um está digitado corretamente quanto o outro está errado, respectivamente.
4- Por que set serve para receber algum elemento
5- O objetivo da palavra super() nos contructores da subclasse é passar os valores para a superclassse
6- A diferença entre Super() e super.atacar() é, respectivamente:
- Onde é passado os valores para superclasse, ou seja, a classe pai
- Invoca a método atacar() da superclasse
7- Isso só é possível graças ao polimorfismo, que consiste em referenciar um objeto de várias formas
8- */
//# sourceMappingURL=game.js.map