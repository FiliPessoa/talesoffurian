class Moeda extends InventoryObject {

    constructor(data = {}) {

        if (typeof data === "number") {
            data = { amount: data, price: data };
        }

        super({
            ...data, // ← primeiro
            id: "moeda",
            src: '/image/peixe/moeda.png',
            price: data.price ?? data.amount ?? 1,
        });

        this.amount = data.amount ?? 1;
       window.Moeda = Moeda;
    }
}




    // Other methods here

// class Moeda extends InventoryObject {
//     // Define id and src as constants within the class
//     static id = "moeda";
//     static src = '/image/peixe/moeda.png';

//     constructor(amount) {
//         // Use the static properties id and src
//         super({
//             id: Moeda.id,
//             src: Moeda.src,
//             price:amount
//         });

//         this.amount = amount || 1; // Set the amount provided or default to 1
        
//     }

//     update(state) {
//         // Your update logic here
//     }

//     startBehavior(state, behavior) {
//         // Your behavior logic here
//     }
// }