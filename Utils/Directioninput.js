class DirectionInput{
    constructor(){
        this.heldDirections = [];
        this.map = {
            "ArrowUp":"up",
            "ArrowDown":"down",
            "ArrowLeft":"left",
            "ArrowRight":"right",
        }
    }

    get direction() {
        return this.heldDirections[0];
    }

    addDirection(dir){
        if(this.heldDirections.indexOf(dir) === -1){
            this.heldDirections.unshift(dir);
        }
    }

    removeDirection(dir){
        const index = this.heldDirections.indexOf(dir);
        if(index > -1){
            this.heldDirections.splice(index,1);
        }
    }

    init(){
        document.addEventListener("keydown", e => {
            const dir = this.map[e.code];
            if(dir){
                this.addDirection(dir);
            }
        });

        document.addEventListener("keyup", e => {
            const dir = this.map[e.code];
            if(dir){
                this.removeDirection(dir);
            }
        });
    }
}

function bindButton(buttonId, direction, directionInput){

    const button = document.getElementById(buttonId);

    const start = (e)=>{
        e.preventDefault();
        directionInput.addDirection(direction);
    };

    const end = (e)=>{
        e.preventDefault();
        directionInput.removeDirection(direction);
    };

    button.addEventListener("touchstart", start);
    button.addEventListener("mousedown", start);

    button.addEventListener("touchend", end);
    button.addEventListener("mouseup", end);
    button.addEventListener("touchcancel", end);
}