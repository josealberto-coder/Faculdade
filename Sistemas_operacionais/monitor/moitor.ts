class conta{

    private saldo: number =0;

    depositar(valor: number): void{
        if(valor >=0){
            this.saldo += valor;
        }else{
            console.log("Valor negativo\n");
        }
    }

    retirar(valor:number): void{
        if(valor>=0){
            this.saldo -= valor;
        }else{
            console.log("valor negativo\n");
        }

    }


}