let player = {
    health : 100,
    fun : 0,
    eatApple : function() {
        console.log('eat apple');
        //local access
        console.log(this.health);

        this.health -= 20;
        console.log(this.health);
    },

    eatCandy : function() {
        console.log('eat candy');
        this.health += 30;
        this.fun += 10;
       console.log(this.health);
       console.log(this.fun);
    },
    eat : function(food){
        if(food == 'apple') {
             this.health += 100;
             this.fun -= 5;
             console.log('Good for health');
        }
        else if(food == 'candy'){
            this.health -= 150;
            this.fun += 10;
            console.log('it is sweet but not good for health.')
        }
    }

};

player.eatApple();
player.eatCandy();
player.eat('apple');

//outside access
console.log(player.health);
console.log(player);
