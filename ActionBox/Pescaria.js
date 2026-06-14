class Pescaria {
    constructor({ text, onComplete }) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
        this.hotkey = "Pescar (P)";
    }

    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("Fish");

        this.element.innerHTML = `
     

        <div class="frame">
            <div class="peixe">
                <img width="120" height="120" id="randomImage" src=" /image/peixe/sempeixe.png" alt="">
            </div>
        </div>

        <div class="right2">
        <div class="fishlog"> </div>
            <button class="pescar">pescar</button>
        </div>`;

        const pescarButton = this.element.querySelector('.pescar');
        pescarButton.addEventListener('click', displayRandomImage);


         let inventory = uiStack.find(ui => ui instanceof Inventory);

if (inventory) {
    inventory.done();
} 
        // If you had a KeyPressListener, include its initialization here as you had before.
       this.enterListener = new KeyPressListener("Enter", () => {
    if (getTopUI() !== this) return;

    this.enterListener.unbind();
    this.done();
});
          this.pListener = new KeyPressListener("KeyP", () => {
             displayRandomImage()
          })
    }


      confirm(){
        displayRandomImage()
    }

   done() {
    if (!this.element) return;

    if (this.enterListener) this.enterListener.unbind();
    if (this.pListener) this.pListener.unbind();

    this.element.remove();
    this.element = null;
      while (uiStack.length > 0) {
        const ui = uiStack.pop();
        if (ui && typeof ui.done === "function") {
            ui.done();
        }
    }
    removeUI(this); // 🔥 remove da stack

    if (this.onComplete) this.onComplete();

    console.log("STACK:", uiStack.map(ui => ui.constructor.name));


       if(quest1Progress1==true && mission1Complete == false){
                      const quest1 = new QuestAprendendoAPescar({})
                      quest1.init( document.querySelector(".game-container"));
                       const eny = uiStack.find(ui => ui instanceof Inventory);
    if (eny) eny.done();
                }
                
}

    init(container) {
        this.createElement();
        container.appendChild(this.element);
        pushUI(this); // 🔥 adiciona na stack
         acccct.textContent = `${this.hotkey}`;

    }
}
function displayRandomImage2() {
    const peixes = [ /* ... Add your array of image URLs here ... */ ];
    const randomIndex = Math.floor(Math.random() * peixes.length);
    const randomImageURL = peixes[randomIndex];
    const randomImage = document.getElementById("randomImage");
    randomImage.src = randomImageURL;
}


function displayRandomImage() {
    firstLvl =0;
    secondLvl =0;
    hasMinhoca = false;
    hasFruta = false;
    hasPeixe1 = false;
    hasPeixe50 = false;
    hasPeixe5 = false;
    const uniqueSpritePaths = [...new Set([
        '/image/peixe/peixe1.png',
          '/image/peixe/peixe1.png',
          '/image/peixe/peixe1.png',
          '/image/peixe/peixe1.png',
          '/image/peixe/peixe1.png',
          '/image/peixe/peixe1.png',
          '/image/peixe/peixe1.png',
          '/image/peixe/peixe1.png',
          '/image/peixe/peixe1.png',
          '/image/peixe/peixe1.png',
          '/image/peixe/peixe5.png',
          '/image/peixe/peixe5.png',
          '/image/peixe/peixe5.png',
          '/image/peixe/peixe5.png',
          '/image/peixe/peixe5.png',
          '/image/peixe/peixe5.png',
          '/image/peixe/peixe5.png',
          '/image/peixe/peixe5.png',
          '/image/peixe/peixe10.png',
          '/image/peixe/peixe10.png',
          '/image/peixe/peixe10.png',
          '/image/peixe/peixe10.png',
          '/image/peixe/peixe10.png',
          '/image/peixe/peixe10.png',
          '/image/peixe/peixe10.png',
          '/image/peixe/peixe10.png',
          '/image/peixe/peixe25.png',
          '/image/peixe/peixe25.png',
          '/image/peixe/peixe25.png',
          '/image/peixe/peixe25.png',
          '/image/peixe/peixe25.png',
          '/image/peixe/peixe25.png',
          '/image/peixe/peixe25.png',
          '/image/peixe/peixe25.png',
          '/image/peixe/peixe50.png',
          '/image/peixe/peixe50.png',
          '/image/peixe/peixe50.png',
          '/image/peixe/peixe50.png',
          '/image/peixe/peixe50.png',
          '/image/peixe/peixe50.png',
          '/image/peixe/peixe50.png',
          '/image/peixe/peixe100.png',
          '/image/peixe/peixe100.png',
          '/image/peixe/peixe100.png',
          '/image/peixe/peixe100.png',
          '/image/peixe/peixe200.png',
          '/image/peixe/peixe200.png',
          '/image/peixe/peixe200.png',
          '/image/peixe/peixe500.png',
    ])];
    // const uniqueSpritePaths = [...new Set([
    //     '/image/peixe/peixe1.png',
    //     '/image/peixe/peixe5.png',
    //     '/image/peixe/peixe10.png',
    //     '/image/peixe/peixe25.png',
    //     '/image/peixe/peixe50.png',
    //     '/image/peixe/peixe100.png',
    //     '/image/peixe/peixe200.png',
    //     '/image/peixe/peixe500.png',
    // ])];
           const peixes = [
          '/image/peixe/peixe1.png',
          '/image/peixe/peixe1.png',
          '/image/peixe/peixe1.png',
          '/image/peixe/peixe1.png',
          '/image/peixe/peixe1.png',
          '/image/peixe/peixe1.png',
          '/image/peixe/peixe1.png',
          '/image/peixe/peixe1.png',
          '/image/peixe/peixe1.png',
          '/image/peixe/peixe1.png',
          '/image/peixe/peixe5.png',
          '/image/peixe/peixe5.png',
          '/image/peixe/peixe5.png',
          '/image/peixe/peixe5.png',
          '/image/peixe/peixe5.png',
          '/image/peixe/peixe5.png',
          '/image/peixe/peixe5.png',
          '/image/peixe/peixe5.png',
          '/image/peixe/peixe10.png',
          '/image/peixe/peixe10.png',
          '/image/peixe/peixe10.png',
          '/image/peixe/peixe10.png',
          '/image/peixe/peixe10.png',
          '/image/peixe/peixe10.png',
          '/image/peixe/peixe10.png',
          '/image/peixe/peixe10.png',
          '/image/peixe/peixe25.png',
          '/image/peixe/peixe25.png',
          '/image/peixe/peixe25.png',
          '/image/peixe/peixe25.png',
          '/image/peixe/peixe25.png',
          '/image/peixe/peixe25.png',
          '/image/peixe/peixe25.png',
          '/image/peixe/peixe25.png',
          '/image/peixe/peixe50.png',
          '/image/peixe/peixe50.png',
          '/image/peixe/peixe50.png',
          '/image/peixe/peixe50.png',
          '/image/peixe/peixe50.png',
          '/image/peixe/peixe50.png',
          '/image/peixe/peixe50.png',
          '/image/peixe/peixe100.png',
          '/image/peixe/peixe100.png',
          '/image/peixe/peixe100.png',
          '/image/peixe/peixe100.png',
          '/image/peixe/peixe200.png',
          '/image/peixe/peixe200.png',
          '/image/peixe/peixe200.png',
          '/image/peixe/peixe500.png',
                ]


const logDiv = document.querySelector('.fishlog');
                 logDiv.style.fontFamily = 'Arial, sans-serif'; // Change this to your desired font
                logDiv.style.fontSize = '16px'; // Change this to your desired font size
                 logDiv.style.textAlign = 'center'; // Center-align the text
                logDiv.style.color = 'black'; // Change this to your desired font color
             
    // Create Fish objects using unique sprite paths
    const fishObjects = uniqueSpritePaths.map(path => new Fish({
        src: path,
        name: path.split('/').pop().split('.')[0],  // extracting name from the path, e.g., "peixe1"
        price: Number(path.match(/\d+/)[0]), // You can set appropriate price
        type: 'FishType',  // You can set appropriate type
        // isca: Number(path.match(/\d+/)[0]) == 1 ? new Isca({name: 'minhoca'}) : new Isca({}),
        // isca: Number(path.match(/\d+/)[0]) == 5 ? new Isca({name: 'Fruta'}) : new Isca({}),
        // isca: Number(path.match(/\d+/)[0]) == 10 ? new Isca({name: 'peixe1'}) : new Isca({}),
        // isca: Number(path.match(/\d+/)[0]) == 25 ? new Isca({name: 'minhoca'}) : new Isca({}),
        // isca: Number(path.match(/\d+/)[0]) == 50 ? new Isca({name: 'peixe1'}) : new Isca({}),
        // isca: Number(path.match(/\d+/)[0]) == 100 ? new Isca({name: 'peixe50'}) : new Isca({}),
        // isca: Number(path.match(/\d+/)[0]) == 200 ? new Isca({name: 'peixe50'}) : new Isca({}),
        // isca: Number(path.match(/\d+/)[0]) == 500 ? new Isca({name: 'peixe5'}) : new Isca({}),
    }));

    // Get a random index from the array of Fish objects
    const randomIndex = Math.floor(Math.random() * fishObjects.length);
    const randomFish = fishObjects[randomIndex];
    const randomImageURL = randomFish.sprite.image.src;

    randomImage.src = randomImageURL;

    if (stamina>0){

    console.log("Lançou a Isca");  
    logDiv.textContent="Lançou a Isca";
   
    console.log(randomFish.price);  
  
    if(inv.length > invMax+1){
        
             
        const textM = new TextMessage({
            text: 'Inventory Full',
            onComplete: () => resolve()
        })
    textM.init(document.querySelector(".game-container"))
    }
    else{
        console.log(isfishinglvl5)
        firstLvl =fishinglvl;
        if (randomFish.price==1){
            inv.forEach((object) => {
                if (object.id === 'minhoca') {
                    hasMinhoca = true;
                }})
                if (hasMinhoca == true){
            const indexOfWorm = inv.findIndex((object) => object.id === 'minhoca');
            iscaNoAnzol(indexOfWorm);
            inv.push(new Peixe1())
             saveInventory() 
            updateFishingxp(10)
            showFloatText("+10 Xp de Pesca", 400, 100, "rgb(97, 218, 75)");
            // saveInventory(inv)
            console.log("Peixe Pescado")
            logDiv.textContent="Peixe Pescado";
                }else{
                   
                    console.log("Peixe Escapou")
                    randomImage.src = " /image/peixe/sempeixe.png";
                    logDiv.textContent="Peixe Escapou";
                }
            
            
        }
        if (randomFish.price==5){
            inv.forEach((object) => {
                if (object.id === 'fruto1') {
                    hasFruta = true;
                }})
                if (hasFruta == true && fishinglvl >= 5){
            const indexOfFruta = inv.findIndex((object) => object.id === 'fruto1');
            iscaNoAnzol(indexOfFruta);
            inv.push(new Peixe5())
            console.log("Peixe Pescado")
            logDiv.textContent="Peixe Pescado";
             saveInventory() 
            updateFishingxp(10)
            showFloatText("+10 Xp de Pesca", 400, 100, "rgb(97, 218, 75)");
                }else{
                   
                    console.log("Peixe Escapou")
                    randomImage.src = " /image/peixe/sempeixe.png";
                    logDiv.textContent="Peixe Escapou";
                }
            
        }
        if (randomFish.price==10){
            inv.forEach((object) => {
                if (object.id === 'peixe1') {
                    hasPeixe1 = true;
                }})
                if (hasPeixe1 == true && fishinglvl >= 10){
            const indexOfPeixe1 = inv.findIndex((object) => object.id === 'peixe1');
            iscaNoAnzol(indexOfPeixe1);
            inv.push(new Peixe10())
            console.log("Peixe Pescado")
            logDiv.textContent="Peixe Pescado";
             saveInventory() 
            updateFishingxp(15)
            showFloatText("+15 Xp de Pesca", 400, 100, "rgb(97, 218, 75)");
                }else{
                   
                    console.log("Peixe Escapou")
                    randomImage.src = " /image/peixe/sempeixe.png";
                    logDiv.textContent="Peixe Escapou";
                }
            
        }
        if (randomFish.price==25){
            inv.forEach((object) => {
                if (object.id === 'peixe1') {
                    hasPeixe1 = true;
                }})
                if (hasPeixe1 == true&& fishinglvl >= 15){
            const indexOfPeixe1 = inv.findIndex((object) => object.id === 'peixe1');
            iscaNoAnzol(indexOfPeixe1);
            inv.push(new Peixe25())
            console.log("Peixe Pescado")
            logDiv.textContent="Peixe Pescado";
             saveInventory() 
            updateFishingxp(15)
            showFloatText("+15 Xp de Pesca", 400, 100, "rgb(97, 218, 75)");
                }else{
                   
                    console.log("Peixe Escapou")
                    randomImage.src = " /image/peixe/sempeixe.png";
                    logDiv.textContent="Peixe Escapou";
                }
            
        }
        if (randomFish.price==50){
            inv.forEach((object) => {
                if (object.id === 'minhoca') {
                    hasMinhoca = true;
                }})
                if (hasMinhoca == true&& fishinglvl >= 20){
            const indexOfWorm = inv.findIndex((object) => object.id === 'minhoca');
            iscaNoAnzol(indexOfWorm);
            inv.push(new Peixe50())
            console.log("Peixe Pescado")
            logDiv.textContent="Peixe Pescado";
             saveInventory() 
            updateFishingxp(20)
            showFloatText("+20 Xp de Pesca", 400, 100, "rgb(97, 218, 75)");
                }else{
                   
                    console.log("Peixe Escapou")
                    randomImage.src = " /image/peixe/sempeixe.png";
                    logDiv.textContent="Peixe Escapou";
                }
            
        }
        if (randomFish.price==100){
            inv.forEach((object) => {
                if (object.id === 'peixe50') {
                    hasPeixe50 = true;
                }})
                if (hasPeixe50 == true&& fishinglvl >= 30){
            const indexOfPeixe50 = inv.findIndex((object) => object.id === 'peixe50');
            iscaNoAnzol(indexOfPeixe50);
            inv.push(new Peixe100())
            console.log("Peixe Pescado")
            logDiv.textContent="Peixe Pescado";
             saveInventory() 
            updateFishingxp(20)
            showFloatText("+20 Xp de Pesca", 400, 100, "rgb(97, 218, 75)");
                }else{
                   
                    console.log("Peixe Escapou")
                    randomImage.src = " /image/peixe/sempeixe.png";
                    logDiv.textContent="Peixe Escapou";
                }
            
        }
        if (randomFish.price==200){
            inv.forEach((object) => {
                if (object.id === 'peixe50') {
                    hasPeixe50 = true;
                }})
                if (hasPeixe50 == true&& fishinglvl >= 40){
            const indexOfPeixe50 = inv.findIndex((object) => object.id === 'peixe50');
            iscaNoAnzol(indexOfPeixe50);
            inv.push(new Peixe200())
            console.log("Peixe Pescado")
            logDiv.textContent="Peixe Pescado";
             saveInventory() 
            updateFishingxp(25)
            showFloatText("+25 Xp de Pesca", 400, 100, "rgb(97, 218, 75)");
                }else{
                   
                    console.log("Peixe Escapou")
                    randomImage.src = " /image/peixe/sempeixe.png";
                    logDiv.textContent="Peixe Escapou";
                }
            
        }
        if (randomFish.price==500){
            inv.forEach((object) => {
                if (object.id === 'peixe5') {
                    hasPeixe5 = true;
                }})
                if (hasPeixe5 == true&& fishinglvl >= 50){
            const indexOfPeixe5 = inv.findIndex((object) => object.id === 'peixe5');
            iscaNoAnzol(indexOfPeixe5);
            inv.push(new Peixe500())
            console.log("Peixe Pescado")
            logDiv.textContent="Peixe Pescado";
            updateFishingxp(50)
            showFloatText("+50 Xp de Pesca", 400, 100, "rgb(97, 218, 75)");
            saveInventory() 
                }else{
                   
                    console.log("Peixe Escapou")
                    randomImage.src = " /image/peixe/sempeixe.png";
                   logDiv.textContent="Peixe Escapou";
                }
            
        } 
        updateStamina(-15)
        showFloatText("-15 de Stamina", 100, 100, "white");
        
       
//         setTimeout('', 5000);
//    inv.push(new Fish({
//     id: "peixe",
//     src:randomFish.sprite.image.src,  
//   }))
// const indexOfWorm = inv.findIndex((object) => object.id === 'minhoca');

// iscaNoAnzol(indexOfWorm);
secondLvl =fishinglvl;


    
}

const alreadyOpen = uiStack.some(ui => ui instanceof FishingInventory);
if (!alreadyOpen) {
    const inventory = new FishingInventory({
        onComplete: () => console.log('closed')
    });
    inventory.init(document.querySelector(".game-container"));
}
    const inventarioFishing = uiStack.find(ui => ui instanceof FishingInventory);

if (inventarioFishing) inventarioFishing.refresh();


if(firstLvl!=secondLvl){

    if(firstLvl!=secondLvl && fishinglvl==5){
         const manualFishing2 = new TextMessageWImage({
          text:"Para Descobrir a isca usada para pescar o Peixe 5 entre no menu do Level de Pesca em: Lvl5 - Peixe 5",
          src:'image/misc/1.png',
          onComplete: () => console.log('closed')
      })
      manualFishing2.init( document.querySelector(".game-container"));
       const manualFishing = new TextMessageWImage({
          text:"Agora Você Pode Pescar o Peixe 5",
          src:'image/peixe/peixe5.png',
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
}
if(firstLvl!=secondLvl && fishinglvl==10){
   const manualFishing = new TextMessageWImage({
          text:"Agora Você Pode Pescar o Peixe 10",
          src:'image/peixe/peixe10.png',
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
}
if(firstLvl!=secondLvl && fishinglvl==25){
     const manualFishing = new TextMessageWImage({
          text:"Agora Você Pode Pescar o Peixe 25",
          src:'image/peixe/peixe25.png',
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
}
if(firstLvl!=secondLvl && fishinglvl==50){
    const manualFishing = new TextMessageWImage({
          text:"Agora Você Pode Pescar o Peixe 50",
          src:'image/peixe/peixe50.png',
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
}
if(firstLvl!=secondLvl && fishinglvl==100){
     const manualFishing = new TextMessageWImage({
          text:"Agora Você Pode Pescar o Peixe 100",
          src:'image/peixe/peixe100.png',
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
}
if(firstLvl!=secondLvl && fishinglvl==200){
     const manualFishing = new TextMessageWImage({
          text:"Agora Você Pode Pescar o Peixe 200",
          src:'image/peixe/peixe200.png',
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
}
if(firstLvl!=secondLvl && fishinglvl==500){
    const manualFishing = new TextMessageWImage({
          text:"Agora Você Pode Pescar o Peixe 500",
          src:'image/peixe/peixe500.png',
          onComplete: () => console.log('closed')
      })
      manualFishing.init( document.querySelector(".game-container"));
}
    

    const nextLvl = new TextMessage({
        text:  "Congratulations you are now level "+fishinglvl+" in fishing",
        onComplete: () => resolve()
    })
    nextLvl.init(document.querySelector(".game-container"))



}

        }else{
            console.log("Eat Something")
            logDiv.textContent="Se Alimente"
            randomImage.src = " /image/ingredients/fruto.png";
            quest1Progress1 = true;
            localStorage.setItem('quest1Progress1', quest1Progress1);
        }
        }

        function iscaNoAnzol(indexToRemove) {
            if (indexToRemove >= 0 && indexToRemove < inv.length) {
                // Check if the index is within valid bounds
        
                // Remove the object at the specified index
                inv.splice(indexToRemove, 1);
        
                // Call the function to update the inventory display
                // updateInventoryDisplay();
                
                // Something to do when the worm is found
               
            } else {
                // Something to do when the worm is not found
                console.log('Sem Isca');
      
            }
        }
        /*
        function captureConsoleLogs() {
            const logDivs = document.getElementsByClassName('fishlog');
        
            if (logDivs.length === 0) {
                console.error('No elements found with class "fishlog".');
                return;
            }
        
            const logDiv = logDivs[0];
        
            if (!logDiv.appendChild) {
                console.error('The selected element does not support appendChild.');
                return;
            }
        
            // Save the original console.log function
            const originalConsoleLog = console.log;
        
            // Override the console.log function
            console.log = function() {
                // Convert arguments to an array and join them into a string
                const logMessage = Array.from(arguments).join(' ');
        
                // Clear the previous log entries
                logDiv.innerHTML = '';
        
                // Create a new div element to display the log message
                const logEntry = document.createElement('div');
                // logEntry.style.fontFamily = 'Arial, sans-serif'; // Change this to your desired font
                // logEntry.style.fontSize = '16px'; // Change this to your desired font size
                 logEntry.style.textAlign = 'center'; // Center-align the text
                // logEntry.style.color = 'black'; // Change this to your desired font color
                logEntry.textContent = logMessage;
        
                // Append the log message to the logDiv
                logDiv.appendChild(logEntry);
        
                // Call the original console.log function
                originalConsoleLog.apply(console, arguments);
            };
        }
*/

        setTimeout(function() {
            // Code to be executed after 5 seconds
        }, 5000);