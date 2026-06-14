class SkillMenu {
    constructor({ text, onComplete }) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
    }
    
    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("SkillMenu");
        this.element.innerHTML = `
            <div class="musicxp"></div>
            <div class="fishingxp"></div>
            <div class="alchemyxp"></div>
            <div class="totalxp"></div>
        `;
        
        // Calculate the totalAmount as you did before
        totalxp=musicxp+fishingxp+alchemyxp;
        const musicxpDiv = this.element.querySelector(".musicxp");
        musicxpDiv.textContent =  `Music Lvl: ${musiclvl} Xp: ${musicxp}`;
        

         const fishingxpDiv = this.element.querySelector(".fishingxp");
         fishingxpDiv.textContent = `Fishing Lvl: ${fishinglvl} Xp: ${fishingxp}`;

         const alchemyxpDiv = this.element.querySelector(".alchemyxp");
         alchemyxpDiv.textContent = `Alchemy Lvl: ${alchemylvl} Xp: ${alchemyxp}`;

          const totalxpDiv = this.element.querySelector(".totalxp");
          totalxpDiv.textContent =  `Total Xp: ${totalxp}`;
        
        
//        this.element.innerHTML = imagesHtml;
        
        // var imageButton = document.getElementById("inventaryImage");
        // let hasVara = false;
        // // Add a click event listener to the image
        // imageButton.addEventListener("click", function() {
        //     hasVara=true
        // });
        this.actionListener = new KeyPressListener("Enter", () => {
           this.actionListener.unbind();
           this.done();
        })
        
          
   
      }
     done() {
    if (!this.element) return;

    if (this.enterListener) this.enterListener.unbind();

    this.element.remove();
    this.element = null;

    removeUI(this); // 🔥 remove da stack

    if (this.onComplete) this.onComplete();

   // console.log("STACK:", uiStack.map(ui => ui.constructor.name));
    if (mission3Complete==false){
    window.testFloat=true
        showFloatHelp({
  id: "globalHelp1",
  text: "Se precisar abrir o menu de Missões aperte a Tecla Q",
  color:"rgba(255, 255, 255, 0.8)",
  x: 400,
  y: 20,
  repeat: 15000,
  width:200,
  firstDelay:0
});
    showFloatHelp({
  id: "globalHelp2",
  text: "Se precisar abrir o menu de Habilidades aperte a Tecla L",
  color:"rgba(255, 255, 255, 0.8)",
  x: 400,
  y: 20,
  repeat: 15000,
  width:200,
  firstDelay:3000
});
showFloatHelp({
  id: "globalHelp3",
  text: "Se precisar abrir o Inventário aperte a Tecla I",
  color:"rgba(255, 255, 255, 0.8)",
  x: 400,
  y: 20,
  repeat: 15000,
  width:200,
  firstDelay:6000
});
showFloatHelp({
  id: "globalHelp4",
  text: "Se precisar abrir o menu de Misturas aperte a Tecla J",
  color:"rgba(255, 255, 255, 0.8)",
  x: 400,
  y: 20,
  repeat: 15000,
  width:200,
  firstDelay:9000
});
showFloatHelp({
  id: "globalHelp5",
  text: "Se precisar abrir as Info Gerais aperte a Tecla M",
  color:"rgba(255, 255, 255, 0.8)",
  x: 400,
  y: 20,
  repeat: 15000,
  width:200,
  firstDelay:12000
});}
}
 

    init(container) {
        this.createElement();
        container.appendChild(this.element)
       pushUI(this); // 🔥 adiciona na stack

       if(mission3Complete==false){
if(window.testFloat ==true){
  console.log(activeHelps)
stopFloatHelp("globalHelp1")
stopFloatHelp("globalHelp2")
stopFloatHelp("globalHelp3")
stopFloatHelp("globalHelp4")
stopFloatHelp("globalHelp5")
}
window.testFloat = false}
    }
}