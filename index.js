class Character{  //to jest konstruktor
    constructor(name, health){
        this.name = name;
        this.health = health;
    }
    introduce() {  //to jest metoda
        console.log(`Jestem ${this.nazwa}, mam ${this.zdrowie} HP`);
    }
}
class Warrior extends Character{
    constructor(name, health, weapon){
        this.name = name;
        this.health = health;
        this.weapon = weapon;

    }
    Character.call(name, health);
    this.weapon = weapon;
}
