class tipoHeroi{
    constructor(nomeHeroi, idadeHeroi, tipoHeroi){
        this.nomeHeroi = nomeHeroi
        this.idadeHeroi = idadeHeroi
        this.tipoHeroi = tipoHeroi
    }

    apresentacao(){
        console.log(`O Herói ${this.nomeHeroi} tem ${this.idadeHeroi} anos e é do tipo ${this.tipoHeroi}`)
    }

    atacar(){
        const ataque = {
        mago: "magia",
        samurai: "katana",
        ninja: "shuriken",
        guerreiro: "espada",
        soldado: "arma",
        bandido: "graveto",
    }[this.tipoHeroi] || "ataque não identificado";
    console.log(`O ${this.tipoHeroi} atacou usando ${ataque}`)
    }
}

let infoHeroi = new tipoHeroi("Leo", 16, "samurai")

infoHeroi.apresentacao()
infoHeroi.atacar()

