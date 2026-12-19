const person = {
    name: "Kiran",

    greet: function() {
        console.log(this.name);
    }
};

person.greet();

//-------------------
function greet() {
    console.log(this);
}

greet();