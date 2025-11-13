let player = {
    age:99,
    name:'Anil',
    isActive : false,
    outfit : {
        colour : 'black&white',
        size : 'L',
        money : 15000,
        isNew : true
    }
};
console.log(player);

console.log(player.name);

console.log(player['isActive']);

player.health = 'Good';

console.log(player);

delete player.health;
console.log(player);
console.log(player.outfit.colour);
console.log(player.outfit.size);
console.log(player.outfit.isNew);
player.outfit.colour = 'Blue';
console.log(player.outfit.colour);

