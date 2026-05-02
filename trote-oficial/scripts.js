function calcular(){
    let qtdeArroz = Number(document.getElementById("qtdeArroz").value)
    let qtdeFeijao = Number(document.getElementById("qtdeFeijao").value)
    let qtdeMacarrao = Number(document.getElementById("qtdeMacarrao").value)
    let qtdeOleo = Number(document.getElementById("qtdeOleo").value)
    let pontos = (qtdeArroz * 10) + (qtdeFeijao * 8) + (qtdeMacarrao * 4) +
                (qtdeOleo * 2)

    let cor = document.getElementById("cor").value
    
    let metaKit 
    if (cor == "verde"){
        metaKit = 61
    }
    else if (cor == "vermelho"){
        metaKit = 32
    }
    else if (cor == "laranja"){
        metaKit = 21
    }
    else if (cor == "amarelo"){
    metakit = 54
    }
else if (cor == "cinza"){
    metakit = 51
    }
else if (cor == "preto"){
    metakit = 60
    }
else if (cor == "magenta"){
    metakit = 44    
    }
else if (cor == "vinho"){
    metakit = 88
    }   
else if (cor == "roxo"){
    metakit = 42
}
    let qtdeKits = Number(document.getElementById("qtdeKits").value)

    if (qtdeKits >= metaKit){ 
        pontos = pontos + 5000 
        if (qtdeKits > metaKit){ 
            pontos = pontos + (qtdeKits - metaKit) * (5000/metaKit)
        }
    }
    else { 
        pontos = pontos + (qtdeKits) * (5000/metaKit)
    }
    let metaSuplemento
    if (metaKit % 2 == 0) { 
        metaSuplemento = metaKit / 2 
    }
    else {
        metaSuplemento = (metaKit / 2) + 0.5
    }

    let qtdeSuplemento = Number(document.getElementById("qtdeSuplemento").value)
    if (qtdeSuplemento >= metaSuplemento){
        pontos = pontos + 5000
        if (qtdeSuplemento > metaSuplemento){
            pontos = pontos + (qtdeSuplemento - metaSuplemento) * (5000/metaSuplemento)
        }
    }
    else {
        pontos = pontos + qtdeSuplemento * (5000/metaSuplemento)
    }

    let metaLeite = metaKit
  
    let metaSangue = metaSuplemento

  
    document.getElementById("result").innerText = "Pontuação: R$ " + pontos.toFixed(2)
}