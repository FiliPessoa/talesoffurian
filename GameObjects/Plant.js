class Canabis extends InventoryObject {

    constructor(config) {
        let canabisGrow='/image/plant/weed.png'
        let x=5;
        if (x==0){
            canabisGrow='/image/plant/weed.png'
        }
        if (x==1){
            canabisGrow='/image/plant/weed1.png'
        }
        if (x==2){
            canabisGrow='/image/plant/weed2.png'
        }
        if (x==3){
            canabisGrow='/image/plant/weed3.png'
        }
        if (x==4){
            canabisGrow='/image/plant/weed4.png'
        }
        if (x==5){
            canabisGrow='/image/plant/weed5.png'
        }
        if (x==6){
            canabisGrow='/image/plant/weed6.png'
        }
        super(config || {
             id : "bud",
             src : canabisGrow,
             price:0
        
        }); 
    };
 
    update(x) {
      // Define a function to increment x
function incrementX() {
    x++;
    console.log(`x is now ${x}`);
  }
  
  // Set up an interval to call incrementX every 5 minutes (300,000 milliseconds)
  const interval = setInterval(incrementX, 300000);
  
  // Optionally, you can clear the interval after a certain number of iterations
  const maxIterations = 6; // For example, stop after 10 increments
  let iterations = 0;
  
  function checkIterations() {
    iterations++;
    if (iterations >= maxIterations) {
      clearInterval(interval); // Stop the interval after reaching the desired number of iterations
      console.log('Interval stopped.');
    }
  }
  
  // Set up a timeout to stop the interval after a certain number of iterations
  setTimeout(checkIterations, maxIterations * 300000);
        
    }

    startBehavior(state, behavior) {
        // Your behavior logic here
    }
}