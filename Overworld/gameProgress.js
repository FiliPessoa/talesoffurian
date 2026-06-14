
window.storyPlayed = {};

function runStory() {

  const map = window.currentMap;
  if (!map) return;

  for (const trigger of STORY_TRIGGERS) {

    if (storyPlayed[trigger.id]) continue;

    if (trigger.when()) {
      storyPlayed[trigger.id] = true;
      map.startCutscene(trigger.events);
      break;
    }
  }
}

window.storyFlags = {
  chegadaNaIlha: true,

};

const STORY_TRIGGERS = [
  
{
  id: "afterFishing",

  when: () => window.progressFlag,

  events: [
    {who: "hero",type:"stand",direction:"down"},
   //  {type:"textMessage", text:`Olá ${window.userId}, Bem vindo a Ilha de Furian`},
  {type:"textMessage", text:`Olá Finoleiro, Bem vindo a Ilha de Furian`},
  {type:"textMessage", text:"Furian não está em casa agora..."},
  {type:"textMessage", text:"Mas ele avisou que você estaria a caminho"},
  {type:"textMessage", text:"Depois dessa viagem imagino que você esteja com fome"},
  {type:"textMessage", text:"Que tal pescar uns peixes?"},
  {type:"questMenu", quest:"quest1"},
  ]
 
},

{
  id: "level5Event",

 when: () => window.progressFlag1,

  events: [
    {who: "hero",type:"stand",direction:"down"},
    { type:"textMessage", text:"Parabéns, agora você já sabe pescar!" },
    { type:"textMessage", text:"Por hora você só consegue pescar o peixinho, mas a medida que você for ganhando experiencia será capaz de pescar peixes mais nutritivos e valiosos" },
    { type:"textMessage", text:"Agora vou te mostrar como preparar um suco saboroso com a fruta vermelha que cresce no arbusto proximo ao galpão" },
    {type:"questMenu", quest:"quest2"},
  ]
},

{
  id: "level5Event2",

 when: () => window.progressFlag2,

  events: [
    {who: "hero",type:"stand",direction:"down"},
    { type:"textMessage", text:"Você deu o primeiro passo na sua jornada Alquímica" },
    { type:"textMessage", text:"A medida que for subindo seu nível de alquimia você aprenderá a fazer outras poções" },
    { type:"textMessage", text:"Poções que aumentam sua energia máxima" },
    { type:"textMessage", text:"Poções que aumentam sua força para carregar mais itens no inventário" },
    { type:"textMessage", text:"Poções que aumentam sua habilidade de evoluir mais rapido ganhando mais xp em suas ações" },
    { type:"textMessage", text:"Poções que aumentam sua habilidade de negociar fazendo com que você consiga preços melhores nas suas compras e vendas" },
    { type:"textMessage", text:"Você já teve contato com a pescaria e a Alquimia, Duas das habilidades que você pode evoluir nesse jogo" },
    { type:"textMessage", text:"Agora vamos conhecer uma nova habilidade, talvez a mais importante aqui na Ilha de Furian, que é a música" },
    {type:"questMenu", quest:"quest3"},
  ]
},


{
  id: "level5Event3",

 when: () => window.progressFlag3,

  events: [
    {who: "hero",type:"stand",direction:"down"},
    { type:"textMessage", text:"Você teve a primeira experiência com um instrumento aqui na Ilha de Furian, que seja a primeira de muitas" },
    { type:"textMessage", text:"Aqui instrumento é o que não falta, temos violões e guitarras, bateria, baixo, guitarra solo, a caixa cantante (criação de Furian), temos até um mini estudio..." },
    { type:"textMessage", text:"Para usar esses instrumentos você tem duas opções, pode juntar dinheiro e compra-los ou então ir subindo de nível para ter acesso as salas de prática" },
    { type:"textMessage", text:"A melhor forma de dar o segundo passo em sua jornada musical é juntar dinheiro para comprar um violão. Com o preço das recompensas que você ganhou está quase lá" },
    { type:"textMessage", text:"Só escolher uma forma de ganhar dinheiro, seja vendendo peixe, sucos ou pifes mais cedo ou mais tarde você juntará o dinheiro necessario" },
    { type:"textMessage", text:"uma sugestão que eu tenho é que você faça a missão de completar a coleção de plantas" },
    { type:"textMessage", text:"Para acessar o menu de missões aperte a tecla Q no teclado e clique nas missões para saber mais detalhes" },
    { type:"textMessage", text:"Então vá fazer esse dinheiro, quando comprar seu violão voltamos a nos falar" },
  ]
},

{
  id: "level5Event5",

 when: () => window.progressFlag4,

  events: [
    {who: "hero",type:"stand",direction:"down"},
    { type:"textMessage", text:"Parabens pela nova compra, vou te dar uma breve explicação de como tocar esse violão" },
    { type:"textMessage", text:"na metodologia das cores desenvolvida pelo Furian cada acorde em uma musica tem uma cor" },
    { type:"textMessage", text:"essa cor representa a função de cada acorde na musica. O acorde de Dó maior pode ter funções diferentes em tons diferentes" },
    { type:"textMessage", text:"no tom de C(Dó) ele é amarelo, no tom de G(Sol) ele é verde e no tom de F(Fá) ele é vermelho" },
    { type:"textMessage", text:"ou seja, se você se guia apenas pelo acorde vc não sabe necessariamente a função do acorde na harmonia, mas pelas cores você tem essa referência" },
    { type:"textMessage", text:"então para explorar a sonoridade das cores pegue o violão e junte as cores em ordens diferentes" },
    {type:"violao", quest:"começando a tocar"},
  ]
},

{
  id: "level5Event5",

 when: () => window.progressFlag5,

  events: [
    {who: "hero",type:"stand",direction:"down"},
    { type:"textMessage", text:"Agora que você já viu como funciona o violão que tal fazer uma música?" },
    { type:"textMessage", text:"Monte uma sequencia de 4 ou 8 acordes que soe bem e clique em salvar" },
    {type:"violao", quest:"fazendo primeira música"},
  ]
}

];






















const INTRO_STORY = [
  {type:"textMessage", text:`Olá ${window.userId}, Bem vindo a Ilha de Furian`},
  {type:"textMessage", text:"Furian não está em casa agora..."},
  {type:"textMessage", text:"Mas ele avisou que você estaria a caminho"},
  {type:"textMessage", text:"Imagino que você esteja com fome"},
  {type:"textMessage", text:"Que tal pescar uns peixes?"},
  {type:"questMenu", quest:"quest1"},
];









this.map.Cutscene1([

    {type:"textMessage", text:"Simbora!"},
    {who: "character2",type:"walk",direction:"left"},
    {who: "character2",type:"walk",direction:"left"},
    {who: "character2",type:"walk",direction:"left"},
    {who: "character2",type:"walk",direction:"left"},
    {who: "character2",type:"walk",direction:"left"},
    {who: "character2",type:"walk",direction:"left"},
    {who: "character2",type:"walk",direction:"left"},
    {who: "character2",type:"walk",direction:"left"},
  
    {who: "hero",type:"stand",direction:"down",time:800},
    {type:"textMessage", text:" Laurian: Hey there, who is coming?"},
    {who: "hero",type:"stand",direction:"right",time:800},
    {type:"textMessage", text:" Furian: My name is Furian"},
    {type:"textMessage", text:" Furian: I've heard a lot of great stories about you and your music"},
    {type:"textMessage", text:" Furian: and i came a long away just to learn from you"},
    {who: "hero",type:"stand",direction:"right",time:800},
    {type:"textMessage", text:" Laurian: Laurian: Oh really? I'm flattered. you arrived in the perfect timing then."},
    {type:"textMessage", text:" Laurian: Lets go to the barn so I can prepare some tea for us"},
    {type:"textMessage", text:" Laurian: Follow me"},
      
   // {type:"changeMap", map:"Church"},
     
  
   
 

 ])


 this.map.cutscene2([
  {type:"metronomo", text:"Tambor"},
  {who: "hero",type:"walk",direction:"up"},
  {who: "hero",type:"walk",direction:"up"},
  {who: "hero",type:"walk",direction:"up"},
  {who: "character2",type:"walk",direction:"up"},
  {who: "character2",type:"walk",direction:"up"},
  {who: "character2",type:"walk",direction:"right"},
  {who: "character2",type:"walk",direction:"right"},
  {who: "character2",type:"walk",direction:"right"},
  {who: "character2",type:"walk",direction:"up"},
  {who: "character2",type:"walk",direction:"up"},
  {who: "character2",type:"walk",direction:"up"},
  {who: "character2",type:"walk",direction:"up"},
  {who: "character2",type:"walk",direction:"up"},
  {who: "character2",type:"walk",direction:"up"},  
  {who: "character2",type:"walk",direction:"up"},
  {who: "character2",type:"walk",direction:"up"},
  {who: "character2",type:"walk",direction:"up"},
  {who: "character2",type:"walk",direction:"left"},
  {who: "character2",type:"walk",direction:"left"},
  {who: "character2",type:"walk",direction:"left"},
  {who: "character2",type:"stand",direction:"down",time:1800},
  {who: "character2",type:"walk",direction:"left"},
  {who: "character2",type:"walk",direction:"left"},
  {who: "character2",type:"walk",direction:"left"},
  {who: "character2",type:"walk",direction:"down"},  
  {who: "character2",type:"walk",direction:"down"},
  {who: "character2",type:"walk",direction:"down"},
  {who: "character2",type:"walk",direction:"down"},
  {who: "character2",type:"walk",direction:"down"},
  {who: "character2",type:"walk",direction:"down"},
  {who: "character2",type:"walk",direction:"down"},
  {who: "character2",type:"walk",direction:"right"},
  {who: "hero",type:"stand",direction:"up",time:800},
  



  
  {type:"textMessage", text:" Laurian: in the next full moon there will be a festival in this island"},
  {type:"textMessage", text:" Laurian: and i don`t have a drummer yet."},
  {type:"textMessage", text:" Laurian: I was wondering if you'd be interested in playing drums with me for the full moon party."},
  {who: "hero",type:"stand",direction:"up",time:800},
  {type:"textMessage", text:" Furian: Wow, that would be awesome! I'd love to play with you."},
  {who: "hero",type:"stand",direction:"up",time:800},
  {type:"textMessage", text:" Laurian: Great! I'll show you the rhythms we'll be playing."},
  {type:"textMessage", text:" Laurian: But first we start with the basics."},
  {who: "character2",type:"walk",direction:"up"},
  {who: "character2",type:"walk",direction:"up"},
  {who: "character2",type:"walk",direction:"up"},
  {who: "character2",type:"walk",direction:"right"},
  {who: "character2",type:"walk",direction:"right"},
  {who: "character2",type:"stand",direction:"down",time:800},
  {type:"textMessage", text:"Laurian: The percussion has 3 main elements. the hi hat, the kick, and the snare."},
  {type:"textMessage", text:"Laurian: The hi hat has the higher pitch and it counts the tempo of the beat."},
  {type:"textMessage", text:"Laurian: In partitures, the note has diferent names acording to the amount of times it plays in one compass loop."},
  {type:"textMessage", text:"Laurian: If the note is played twice in the compass it is called minima."},
  {type:"textMessage", text:"Laurian: If the note is played 4 times is called seminima."},
  {type:"textMessage", text:"Laurian: If the note is played 8 times is called colcheia."},
  {type:"textMessage", text:"Laurian: and if the note is played 16 times it is called semicolcheia."},
  {type:"hihat", text:"Tambor"},
  {type:"textMessage", text:"Laurian: while the hi hat marks the cadence of the music, the kick and the snare accentuate certain positions of the beat"},
  {type:"textMessage", text:"Laurian: The kick accentuate the lowest tone of the percussion"},
  {type:"kick", text:"Tambor"},
  {type:"textMessage", text:"Laurian: and the snare accentuate a higher tone of the percussion"},
  {type:"clap", text:"Tambor"},
  {type:"textMessage", text:"Laurian: the way that kick and snare are combined in the beat determinate the rhythm of the song."},
  {type:"textMessage", text:"Laurian: come here so i can show you the first rhythm"},
  {who: "character2",type:"walk",direction:"left"},
  {who: "character2",type:"walk",direction:"left"},
  {who: "character2",type:"stand",direction:"right",time:800},
  {who: "hero",type:"walk",direction:"right"},
  {who: "hero",type:"walk",direction:"right"},
  {who: "hero",type:"walk",direction:"up"}, 
  {who: "hero",type:"walk",direction:"up"}, 
  {who: "hero",type:"walk",direction:"up"}, 
  {who: "hero",type:"walk",direction:"up"}, 
  {who: "hero",type:"walk",direction:"left"},
  {who: "hero",type:"walk",direction:"left"},
  {who: "hero",type:"stand",direction:"down",time:800},
  {type:"textMessage", text:"Laurian: in the first song the hi hat will be played in Colcheia"},
  
  
  {type:"metronomo", text:"Tambor"},
 
 
   

 


])