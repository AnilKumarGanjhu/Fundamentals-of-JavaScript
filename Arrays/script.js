let database = ['turtle', 'cat', 'bird', 'dog'];
console.log(database)
console.log(database.length)

let animal = database[3];
console.log(animal);

database[2] = 'Horse';
console.log(database)

let lastAnimal = database[database.length - 1];
console.log(lastAnimal);

database.push('Monkey');
console.log(database)

database.pop();
console.log(database)

database.forEach(function(entry, index) {
      console.log(entry, index)
}); 

let catagories = [
    {
        title : 'Java',
        author : 'Anil',
        copies : 1
    },
    {
        title : 'JavaScript',
        author : 'Anil',
        copies : 1
    },
    {
        title : 'DBA',
        author : 'Harsha',
        copies : 1
    }
]

catagories.forEach(function (entry) {
    if(entry.author == 'Anil') {
        entry.copies++;
    }
});

console.log(catagories);