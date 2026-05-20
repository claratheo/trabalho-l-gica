



let introducao = prompt("Olá aventureiro! Antes de começar essa aventura preciso que você me diga o seu nome.");
alert("Bem-vindo " + introducao + "! Agora vamos começar a aventura!");


alert("Aventureiro você é um grande guerreiro vinking que precisa derrotar os inimigos para proteger sua vila, mas para isso vc precisa escolher sua arma e sua armadura, escolha sabiamente para não morrer na primeira batalha! (você tem 10 pontos para gastar entre armas e armaduras)");

// ESCOLHAS
let pontos = 10;


let armaEscolhida = ""
let danoEspada = 8;
let danoArco = 16;
let danoAdaga = 4;

// ESCOLHA ARMA 
while (true) {
  let arma = prompt(
    introducao + ", você começa essa aventura com uma arma nível um, qual deseja escolher?\n" +
    " 1- Espada--5 pontos (dano: 8)" +
    "\n 2- Arco--7 pontos (dano: 16)" +
    "\n 3- Adaga--3 pontos (dano: 4)"
    );


if (arma == "1" && pontos >= 5) {
    armaEscolhida = "Espada";
    pontos -= 5;
    break;
} else if (arma == "2" && pontos >= 7) {
    armaEscolhida = "Arco";
    pontos -= 7;
    break;
} else if (arma == "3" && pontos >= 3) {
    armaEscolhida = "Adaga";
    pontos -= 3;
    break;
} else {
    alert("Opção inválida ou pontos insuficientes, por favor escolha uma opção válida.");
}

}



alert("Arma escolhida:" + armaEscolhida + ". Pontos restantes: " + pontos);

// ARMADURA

let armaduraEscolhida = ""
let defesaCouro = 2;   
let defesaFerro = 4;
let defesaAco = 6;

while(true) {
 let armadura = prompt(
 + introducao + ", você também começa com uma armadura nível um, qual deseja escolher?\n" +
" 1- Armadura de couro--2 pontos (defesa: 2)" +
"\n 2- Armadura de ferro--4 pontos (defesa: 4)" +
"\n 3- Armadura de aço--6 pontos (defesa: 6)"
);

if (armadura == "1" && pontos >= 2) {
    armaduraEscolhida = "Armadura de couro";
    pontos -= 2;
    break;
} else if (armadura == "2" && pontos >= 4) {
    armaduraEscolhida = "Armadura de ferro";
    pontos -= 4;
    break;
}   else if (armadura == "3" && pontos >= 6) {
    armaduraEscolhida = "Armadura de aço";
    pontos -= 6;
    break;
} else {
    alert("Opção inválida ou pontos insuficientes, por favor escolha uma opção válida.");
}

}

// DEFINIR DEFESA 
let defesaJogador =
armaduraEscolhida == "Armadura de couro" ? defesaCouro :
armaduraEscolhida == "Armadura de ferro" ? defesaFerro :
defesaAco;

// STATUS 
let vida = 100;
let vidaInimigo = 30;
let danoInimigo = 10;
let defesaInimigo = 2;



alert("Armadura escolhida:" + armaduraEscolhida + ". Pontos restantes: " + pontos);

alert("Muito bem " + introducao + ", você escolheu a arma " + armaEscolhida + " e a armadura " + armaduraEscolhida + ". Agora vamos para a primeira batalha!"); 

alert("Antes de começar saiba que você é um guerreiro nível 1 e tem 100 pontos de vida, caso durate a jornada esse pontos de vida zerarem a jornada sera encerrada")


alert("Mas " + introducao + ", não se preocupe durante sua aventura seu nível e sua vida irão aumentar dependendo de suas escolhas e vitórias, porém cuidado pois os inimigos também ficarão mais fortes a cada batalha, então escolha sabiamente suas ações para sobreviver e proteger sua vila!");

alert("Agora vamos começar, prepare-se para enfrentar os inimigos e proteger sua vila! Boa sorte, aventureiro " + introducao + "!");
alert("Você está caminhando pela floresta quando de repente é atacado por um grupo de bandidos! Eles estão armados e prontos para lutar. O que você faz?");

// BATALHA FASE 1


let defesaTurnoInimigo = 0;

while (vida > 0 && vidaInimigo > 0) {

        let defesaTurnoJogador = 0;
        defesaInimigo = 0;


     let acao = prompt(
        "Sua vida: " + vida +
        "\nVida inimigo: " + vidaInimigo +
        "\n\n1- Atacar\n2- Fugir\n3- Defender"
    );
    
   
//    ACAO JOGADOR 
    if (acao == "1") {

        let danoJogador = 
        armaEscolhida == "Espada" ? danoEspada : 
        armaEscolhida == "Arco" ? danoArco :
         danoAdaga;

        let danoFinal = danoJogador - (defesaInimigo + defesaTurnoInimigo);
        if (danoFinal < 0) danoFinal = 0;

        vidaInimigo -= danoFinal;


        alert("Você ataca o inimigo com sua " + armaEscolhida + " e causa " + danoFinal + " de dano! O inimigo tem " + vidaInimigo + " pontos de vida restantes.");

    } else if (acao == "2") {

        let rolagemFuga = Math.floor(Math.random() * 10);

        alert("Você tentou fugir... (número sorteado: " + rolagemFuga + ")");
        
        if (rolagemFuga % 2 == 0) {
            alert("Você conseguiu fugir com sucesso!");
            break;
        } else {
            alert("Você falhou em fugir! O inimigo aproveita a oportunidade para atacar!");
            let danoRecebido = danoInimigo - defesaJogador;
            if (danoRecebido < 0) danoRecebido = 0;
            vida -= danoRecebido;
            alert("O inimigo te ataca e causa " + danoRecebido + " de dano! Você tem " + vida + " pontos de vida restantes.");

        }
    } else if (acao == "3") {

        alert("Você levanta a sua guarda para se preparar para receber o próximo golpe, aumentando sua defesa em 2 pontos por um turno!");
        defesaTurnoJogador = 2;

       
    } else {
        alert("Opção inválida, por favor escolha uma ação válida.");
    }

// ACAO INIMIGO 
    if (vidaInimigo > 0) {

        let rolagemInimigo = Math.floor(Math.random() * 100);
        alert("Rolagem do Inimigo: " + rolagemInimigo);


        if (rolagemInimigo <= 30) {

            alert("O inimigo erra o ataque!");
            

        } else if (rolagemInimigo <= 70) {
            alert("O inimigo acerta o ataque!");

            let danoRecebido = danoInimigo - (defesaJogador + defesaTurnoJogador);
            if (danoRecebido < 0) danoRecebido = 0;

            vida -= danoRecebido;

            alert("O inimigo te ataca e causa " + danoRecebido + " de dano! Você tem " + vida + " pontos de vida restantes.");
        
            } else {
                alert("O inimigo prepara para se defender, aumentando sua defesa em 2 pontos por um turno!");
                defesaTurnoInimigo = 2;
            }
            
        }
    }

    if (vida <= 0) {
        alert("Você foi derrotado pelos bandidos... A vila está em perigo! Fim de jogo.");
    } else if (vidaInimigo <= 0) {
        alert("Parabéns " + introducao + "! Você derrotou os bandidos e protegeu sua vila! Agora vamos continuar a aventura (você ganhou 24 pontos).");
    }

    let continuar = prompt("Deseja continuar para a próxima batalha?\n1- Sim\n2- Não");

    if (continuar == "1") {

        
        pontos += 24;

        alert("Ótimo! Mas antes você precisa fazer melhorias nos seus equipamentos e/ou melhorar a sua vida para enfrentar inimigos mais fortes! Você tem " + pontos + " pontos para gastar entre melhorias de arma, armadura e vida. Escolha sabiamente!");

        // MELHORAR VIDA 
        let melhorarVida = prompt(
            "Você quer aumentar sua vida?\n" +
            "1- Sim (custa 10 pontos, aumenta 20 pontos de vida)\n" +
            "2- Não"
        );
        if (melhorarVida == "1" && pontos >= 10) {
            vida += 20;
            pontos -= 10;
            alert("Sua vida aumentou para " + vida + " pontos! Pontos restantes: " + pontos);
        }
        // MELHORAR ARMA 
        let melhorarArma = prompt(
            "Você quer melhorar sua arma?\n" +
            "1- Sim (custa 12 pontos, aumenta o dano em 5 pontos)\n" +
            "2- Não"
        );
        if (melhorarArma == "1" && pontos >= 12) {

            if (armaEscolhida == "Espada") {
                danoEspada += 5;
            } else if (armaEscolhida == "Arco") {
                danoArco += 5;
            } else if (armaEscolhida == "Adaga") {
                danoAdaga += 5;
            }
            pontos -= 12;
            alert("Sua arma " + armaEscolhida + " ficou mais forte! Pontos restantes: " + pontos);
        }
        // MELHORAR ARMADURA
        let melhorarArmadura = prompt(
            "Você quer melhorar sua armadura?\n" +
            "1- Sim (custa 12 pontos, aumenta a defesa em 3 pontos)\n" +
            "2- Não"
        );
        if (melhorarArmadura == "1" && pontos >= 12) {
            defesaJogador += 3;
            pontos -= 12;
            alert("Sua armadura melhorou! Defesa aumentada em 3 pontos. Pontos restantes: " + pontos);
        }

    }

    // INIMIGO NÍVEL 2 
    vidaInimigo = 60;
    danoInimigo = 12;
    defesaInimigo = 4;

    alert(" Durante sua vigia na floresta, você escuta barulhos estranhos até que se encontra com um guerreiro espião de outra vila! Prepare-se para a batalha!");

    // FASE 2 
    
    while (vida > 0 && vidaInimigo > 0) {
        
        let defesaTurnoInimigo = 0;
        let defesaTurnoJogador = 0;
        

    let escolha = prompt(" Você avista o espiâo antes que ele te veja, assim, tendo uma vantagem em ataques furtivos e de fugir, o que deseja fazer " + introducao + "?\n" +
"1- Atacar furtivamente (mais dois pontos de dano)\n" +
"2- Fugir(caso não consiga você pode tentar outra vez)\n" +
"3- Defender"
     )

    //  ACAO JOGADOR 

     if (escolha == "1") {

        let danoJogador = 
        armaEscolhida == "Espada" ? danoEspada : 
        armaEscolhida == "Arco" ? danoArco :
         danoAdaga;

        let danoFinal = danoJogador + 2 - (defesaInimigo + defesaTurnoInimigo);
        if (danoFinal < 0) danoFinal = 0;

        vidaInimigo -= danoFinal; 
        if (vidaInimigo < 0) vidaInimigo = 0;

        alert("Você ataca furtivamente o espião com sua " + armaEscolhida + " e causa " + danoFinal + " de dano! O espião tem " + vidaInimigo + " pontos de vida restantes.");

     }else if (escolha == "2") {

        let rolagemFuga = Math.floor(Math.random() * 10);

        alert("Você tentou fugir... (número sorteado: " + rolagemFuga + ")");

        if (rolagemFuga % 2 == 0) {
            alert("Você conseguiu fugir com sucesso!");
            break;
        } else {
            let segundaRolagem = Math.floor(Math.random() * 10);

            alert("Você tentou fugir, mas quase falhou! como você estava furtivo, guerreiro " + introducao + ", você tem uma segunda chance de fugir! (número sorteado: " + segundaRolagem + ")");
            if (segundaRolagem % 2 == 0) {

                alert("Você conseguiu fugir com sucesso!");
                break;
            } else {
                alert("Você falhou em fugir novamente! Prepare-se!");
            }
    }
} else if (escolha == "3") {

    alert("Você levanta a sua guarda para se preparar para receber o próximo golpe, aumentando sua defesa em 2 pontos por um turno!");
    defesaTurnoJogador = 2;
} else {
    alert("Opção inválida, por favor escolha uma ação válida.");
    continue;
}

    // ACAO INIMIGO 
    if (vidaInimigo > 0) {

        let rolagemInimigo = Math.floor(Math.random() * 100);
        alert("Rolagem do Inimigo: " + rolagemInimigo);

        if (rolagemInimigo <= 30) {

            alert("O espião erra o ataque!");

        } else if (rolagemInimigo <= 70) {

            alert("O espião acerta o ataque!");
            let danoRecebido = danoInimigo - (defesaJogador + defesaTurnoJogador);
            if (danoRecebido < 0) danoRecebido = 0;

            vida -= danoRecebido;
            if (vida < 0) vida = 0;

            alert("O espião te ataca e causa " + danoRecebido + " de dano! Você tem " + vida + " pontos de vida restantes.");

        } else {

            alert("O espião prepara para se defender, aumentando sua defesa em 2 pontos por um turno!");
            defesaTurnoInimigo = 2;
        }

    }
    if (vida <= 0) {
        alert("Você foi derrotado! Game Over.");
    } else if (vidaInimigo <= 0) {
        alert("Parabéns " + introducao + "! Você derrotou o espião e protegeu sua vila! Agora vamos continuar a aventura (você ganhou 30 pontos).");
    }
}
    alert("Agora vamos melhorar seus equipamentos e vida para a próxima batalha! Você tem 30 pontos para gastar entre melhorias de arma, armadura e vida. Escolha sabiamente!");

pontos += 30;

// MELHORAR VIDA
let melhorarVida = prompt(
    "Você quer aumentar sua vida?\n" +
    "1- Sim (custa 15 pontos, aumenta 25 pontos de vida)\n" +
    "2- Não"
);
if (melhorarVida == "1" && pontos >= 15) {
    vida += 25;
    pontos -= 15;
    alert("Sua vida aumentou para " + vida + " pontos! Pontos restantes: " + pontos);
}   
// MELHORAR ARMA
let melhorarArma = prompt(
    "Você quer melhorar sua arma?\n" +
    "1- Sim (custa 18 pontos, aumenta o dano em 7 pontos)\n" +
    "2- Não"
);
if (melhorarArma == "1" && pontos >= 18) {  
    if (armaEscolhida == "Espada") {
        danoEspada += 7;
    } else if (armaEscolhida == "Arco") {
        danoArco += 7;
    } else if (armaEscolhida == "Adaga") {
        danoAdaga += 7;
    }
    pontos -= 18;
    alert("Sua arma " + armaEscolhida + " ficou mais forte! Pontos restantes: " + pontos);
}
// MELHORAR ARMADURA
let melhorarArmadura = prompt(
    "Você quer melhorar sua armadura?\n" +  
    "1- Sim (custa 18 pontos, aumenta a defesa em 5 pontos)\n" +
    "2- Não"
);  
if (melhorarArmadura == "1" && pontos >= 18) {
    defesaJogador += 5;
    pontos -= 18;
    alert("Sua armadura melhorou! Defesa aumentada em 5 pontos. Pontos restantes: " + pontos);
}

    alert("Ótimo! Agora você está mais preparado para enfrentar inimigos mais fortes! Vamos para a próxima batalha!");

    alert("Após derrotar o espião, você continua sua vigia pela floresta e encontra um grupo de guerreiros inimigos que estão planejando atacar sua vila! Prepare-se para a sua próxima batalha!");

    // FASE 3 
    vidaInimigo = 90;
    danoInimigo = 15;
    defesaInimigo = 6;

    while (vida > 0 && vidaInimigo > 0) {

        let defesaTurnoInimigo = 0;
        let defesaTurnoJogador = 0;

    let escolha = prompt(" Você avista os guerreiros ao mesmo tempo que eles avistam você," + introducao + ", o que deseja fazer?\n" +
"1- Atacar\n" +
"2- Fugir\n" +
"3- Defender"
     )

    //  ACAO JOGADOR
        if (escolha == "1") {
        let danoJogador = 
        armaEscolhida == "Espada" ? danoEspada : 
        armaEscolhida == "Arco" ? danoArco :
         danoAdaga;
        let danoFinal = danoJogador - (defesaInimigo + defesaTurnoInimigo);
        if (danoFinal < 0) danoFinal = 0;
        vidaInimigo -= danoFinal; 
        if (vidaInimigo < 0) vidaInimigo = 0;
        alert("Você ataca os guerreiros com sua " + armaEscolhida + " e causa " + danoFinal + " de dano! Os guerreiros têm " + vidaInimigo + " pontos de vida restantes.");
     } else if (escolha == "2") {
        let rolagemFuga = Math.floor(Math.random() * 10);
        alert("Você tentou fugir... (número sorteado: " + rolagemFuga + ")");
        if (rolagemFuga % 2 == 0) {
            alert("Você conseguiu fugir com sucesso!");
            break;
        } else {
            alert("Você falhou em fugir! Prepare-se para a batalha!");
            
        }
    } else if (escolha == "3") {
        alert("Você levanta a sua guarda para se preparar para receber o próximo golpe, aumentando sua defesa em 2 pontos por um turno!");
        defesaTurnoJogador = 2;
    } else {
        alert("Opção inválida, por favor escolha uma ação válida.");
        continue;
    }

    // ACAO INIMIGO
    if (vidaInimigo > 0) {
        let rolagemInimigo = Math.floor(Math.random() * 100);
        alert("Rolagem do Inimigo: " + rolagemInimigo);
        if (rolagemInimigo <= 30) {
            alert("Os guerreiros erram o ataque!");
        } else if (rolagemInimigo <= 70) {
            alert("Os guerreiros acertam o ataque!");
            let danoRecebido = danoInimigo - (defesaJogador + defesaTurnoJogador);
            if (danoRecebido < 0) danoRecebido = 0;
            vida -= danoRecebido;
            if (vida < 0) vida = 0;
            alert("Os guerreiros te atacam e causam " + danoRecebido + " de dano! Você tem " + vida + " pontos de vida restantes.");
        } else {
            alert("Os guerreiros preparam para se defender, aumentando sua defesa em 2 pontos por um turno!");
            defesaTurnoInimigo = 2;
        }
    }
    if (vida <= 0) {
        alert("Você foi derrotado! Game Over.");
    } else if (vidaInimigo <= 0) {
        alert("Parabéns " + introdução + "! Você derrotou os guerreiros e protegeu sua vila! Você é um verdadeiro herói!.");
        alert(+ introdução + ", você ganhou 40 pontos por essa vitória épica!")
    } else {
        alert("A batalha continua! Lute com coragem, aventureiro " + introducao + "!");
    }
}

pontos += 40;

// melhorar vida 
let melhorarVida = prompt(
    "Você quer aumentar sua vida?\n" +
    "1- Sim (custa 20 pontos, aumenta 30 pontos de vida)\n" +
    "2- Não"
);  
if (melhorarVida == "1" && pontos >= 20) {
    vida += 30;
    pontos -= 20;
    alert("Sua vida aumentou para " + vida + " pontos! Pontos restantes: " + pontos);
}

// melhorar arma
let melhorarArma = prompt(
    "Você quer melhorar sua arma?\n" +
    "1- Sim (custa 25 pontos, aumenta o dano em 10 pontos)\n" +
    "2- Não"

);
if (melhorarArma == "1" && pontos >= 25) {
    if (armaEscolhida == "Espada") {
        danoEspada += 10;
    } else if (armaEscolhida == "Arco") {
        danoArco += 10;
    } else if (armaEscolhida == "Adaga") {
        danoAdaga += 10;
    }
    pontos -= 25;
    alert("Sua arma " + armaEscolhida + " ficou mais forte! Pontos restantes: " + pontos);
}

// melhorar armadura
let melhorarArmadura = prompt(
    "Você quer melhorar sua armadura?\n" +  
    "1- Sim (custa 25 pontos, aumenta a defesa em 7 pontos)\n" +
    "2- Não"
);
if (melhorarArmadura == "1" && pontos >= 25) {
    defesaJogador += 7;
    pontos -= 25;
    alert("Sua armadura melhorou! Defesa aumentada em 7 pontos. Pontos restantes: " + pontos);
}

// fase 4 boss final
vidaInimigo = 150;
danoInimigo = 20;
defesaInimigo = 10;

alert("Após derrotar os guerreiros inimigos, você continua sua vigia pela floresta e encontra o líder dos invasores, um guerreiro poderoso e implacável que está planejando destruir sua vila! Prepare-se para a batalha final!");

while (vida > 0 && vidaInimigo > 0) {
    let defesaTurnoInimigo = 0;
    let defesaTurnoJogador = 0; 

    let escolha = prompt(" Você avista o líder inimigo ao mesmo tempo que ele avista você," + introducao + ", o que deseja fazer?\n" +
"1- Atacar\n" +
"2- Defender"
     )
    //  ACAO JOGADOR
    if (escolha == "1") {
        let danoJogador =   
        armaEscolhida == "Espada" ? danoEspada :
        armaEscolhida == "Arco" ? danoArco :
         danoAdaga;
        let danoFinal = danoJogador - (defesaInimigo + defesaTurnoInimigo);
        if (danoFinal < 0) danoFinal = 0;
        vidaInimigo -= danoFinal; 
        if (vidaInimigo < 0) vidaInimigo = 0;
        alert("Você ataca o líder inimigo com sua " + armaEscolhida + " e causa " + danoFinal + " de dano! O líder inimigo tem " + vidaInimigo + " pontos de vida restantes.");
     } else if (escolha == "2") {
        alert("Você levanta a sua guarda para se preparar para receber o próximo golpe, aumentando sua defesa em 4 pontos por um turno!");
        defesaTurnoJogador = 4;
}

    // ACAO INIMIGO
    if (vidaInimigo > 0) {
        let rolagemInimigo = Math.floor(Math.random() * 100);
        alert("Rolagem do Inimigo: " + rolagemInimigo);
        if (rolagemInimigo <= 30) {
            alert("O líder inimigo erra o ataque!");
        } else if (rolagemInimigo <= 70) {
            alert("O líder inimigo acerta o ataque!");
            let danoRecebido = danoInimigo - (defesaJogador + defesaTurnoJogador);
            if (danoRecebido < 0) danoRecebido = 0;
            vida -= danoRecebido;
            if (vida < 0) vida = 0;
            alert("O líder inimigo te ataca e causa " + danoRecebido + " de dano! Você tem " + vida + " pontos de vida restantes.");
        } else {
            alert("O líder inimigo prepara para se defender, aumentando sua defesa em 4 pontos por um turno!");
            defesaTurnoInimigo = 4;
        }   
    }
    if (vida <= 0) {
        alert("Você foi derrotado! Game Over.");
    } else if (vidaInimigo <= 0) {
        alert("Parabéns " + introducao + "! Você derrotou o líder inimigo e salvou sua vila! Agora você pode descansar guerreiro " + introdução + ".");
    } else {
        alert("A batalha continua! Lute com coragem, aventureiro " + introdução + "!");
    }
}







