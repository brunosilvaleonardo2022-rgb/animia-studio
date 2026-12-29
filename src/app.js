const ESTILOS = {
  dreamcore: {
    nome: "Dreamcore",
    cena: "corredores vazios, casinha flutuando em nuvens rosas, escadaria para o céu, espiral brilhante, nostalgia estranha, pessoas andando de longe",
    hashtags: "#dreamcore #liminalspace #weirdcore #nostalgia #sonho #aesthetic #kwai #fyp",
    gancho: "Você já esteve nesse lugar antes? 🌙✨"
  },
  futurista: {
    nome: "Cidade futurista no espaço",
    cena: "cidade vertical com prédios gigantescos, carros futuristas voando sem hélices, trens suspensos, pessoas caminhando, Terra gigante e próxima no céu noturno",
    hashtags: "#futuro #cidadefuturista #espaco #scifi #kwai #fyp #viral #tecnologia",
    gancho: "Você moraria numa cidade construída no espaço? 🚀🌌"
  },
  darkfantasy: {
    nome: "Dark fantasy anos 80",
    cena: "cavaleiros de armaduras brilhantes, seres mágicos, castelos gigantescos, fadas, reis e bruxas, névoa e luz dourada, estética de filme dos anos 80",
    hashtags: "#darkfantasy #fantasia #anos80 #cavaleiros #castelo #kwai #fyp #viral",
    gancho: "Um reino esquecido dos anos 80... ⚔️🏰✨"
  },
  ruaLua: {
    nome: "Rua até a lua (anos 70/80)",
    cena: "jardim com casas coloridas, rua reta que vai até a lua, carros parados dos dois lados, pessoas com roupas, penteados e vestidos dos anos 70 e 80",
    hashtags: "#anos70 #anos80 #retro #nostalgia #lua #kwai #fyp #viral",
    gancho: "Essa rua vai direto até a lua 🌕🚗"
  }
};

const select = document.getElementById("estilo");
for (const [id, estilo] of Object.entries(ESTILOS)) {
  const option = document.createElement("option");
  option.value = id;
  option.textContent = estilo.nome;
  select.appendChild(option);
}

document.getElementById("gerar").addEventListener("click", () => {
  const estilo = ESTILOS[select.value];
  const ideia = document.getElementById("ideia").value.trim();
  const som = document.getElementById("som").value;

  document.getElementById("prompt").textContent =
    `Vídeo vertical 9:16, estilo ${estilo.nome}: ${estilo.cena}.` +
    (ideia ? ` Ideia principal: ${ideia}.` : "") +
    ` Som: ${som}. Sem texto, sem título e sem marca d'água na tela.`;

  document.getElementById("roteiro").textContent =
    `0-3s  Gancho: cena de abertura do estilo ${estilo.nome}, texto na tela só se pedido.\n` +
    `3-10s Desenvolvimento: câmera se movendo devagar pela cena${ideia ? ` — ${ideia}` : ""}.\n` +
    `10-20s Clímax: o elemento mais estranho ou grandioso aparece.\n` +
    `Final Loop: volta exatamente para a primeira cena.`;

  document.getElementById("descricao").textContent =
    `${estilo.gancho}\n${estilo.hashtags}`;
});
