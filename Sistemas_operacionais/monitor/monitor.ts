class produto{

     produtos: string[] = [];
    private limite: number = 10; //Exemplo 

    inserir(item:string): void{
        if(this.produtos.length <= this.limite ){
            this.produtos.push(item);
        }else{
            console.log("Já foi atingido a capacidade máxima\n");
        }
    }

    retirar(item:string): void{
        if(this.produtos.length > 0){
            const indice = this.produtos.indexOf(item);

            this.produtos.splice(indice, 1);
        }else{
            console.log("Nenhum produto existente\n");
        }

    }
}


