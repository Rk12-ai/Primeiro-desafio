function heroi(nome, xp) {
    let nivel = xp;
    
    if (nivel <= 1000){
        return "Ferro"
    }   else if (nivel >= 1001 && nivel <= 2000){
        return "Bronze"
    }   else if (nivel >= 2001 && nivel <= 5000){
        return "Prata"
    }   else if (nivel >= 5001 && nivel <= 7000){
        return "Ouro"
    }   else if (nivel >= 7001 && nivel <= 8000){
        return "Platina"
    }   else if (nivel >= 8001 && nivel <= 9000){
        return "Ascendente"  
    }   else if (nivel >= 9001 && nivel <= 10000){
        return "Imortal"
    }   else if (nivel >= 10001){
        return "Radiante"
    }
}

let nome = "Homelander"
let xp = 9500
let nivel = heroi(nome, xp)
console.log("O Herói de nome " + nome + " está no nível " + nivel)