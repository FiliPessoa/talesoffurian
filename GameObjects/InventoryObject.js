class InventoryObject {

    constructor(config = {}, rest = {}) {

        const data = { ...config, ...rest };

        this.id = data.id;
        this.amount = data.amount;
        this.price = data.price;
        this.text = data.text;

        this.isMounted = false;
        this.selectionHeight = 256;
        this.selectionWidth = 256;
        this.height = 50;
        this.width = 50;

        this.sprite = new Sprite({
            gameObject: this,
            src: data.src,
        });

        this.instanceId =
            config.instanceId ??
            crypto.randomUUID();

        Object.assign(this, data);
    }

   toJSON() {
    const data = { ...this };   // copia todas as propriedades
    delete data.sprite;          // remove sprite
    data.instanceId = this.instanceId; // garante que instanceId está lá
    data.className = this.constructor.name; // salva a classe
    return data;
}
    use() {
        console.log("Using item:", this.id);
        // Add your custom action logic here
    }
    drop() {
        console.log("Dropping item:", this.id);
        // Add your custom action logic here
    }


update(state) {}

startBehavior(state,behavior) {}

}