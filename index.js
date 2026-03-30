//STUDENTS GRADING SYSTEM

// let name='esther';
// console.log('hello world');

// let items=['balls','cars','dolls','girls'];
// console.log(items.length)
// console.log(items[3])

// let student=prompt('Enter your name');
// let marks=(prompt('Enter your marks'));

// console.log(student, + " " + marks,('marks'))
// if (marks>=80){
//     console.log('grade A')
// }else if(marks>=75){
//     console.log('grade B+')
// }else if(marks>=70){
//     console.log('grade B')
// }else if(marks>=65){
//     console.log('grade C+')
// }else if(marks>=60){
//     console.log('grade D+')
// }else if(marks>=55){
//     console.log('grade D')
// }else if(marks>=50){
//     console.log('grade E')
// }else{
//     console.log('F, you failed')
// }

//FOR LOOP
console.log('THE FOR LOOP')
for(let i=0; i < 7; i++){
    console.log(i);
}

//WHILE LOOP
console.log('WHILE LOOP')
let a=0;
while(a<7){
    console.log(a);
    a += 1 ;
}
//do while
console.log('THE DO WHILE LOOP')
let x=0;
do{
    console.log(x);
    x += 1;
}
while(x<7);

//Mixed Array
let mixedArray=["Esther",24,"Uganda",true,null,undefined,{name: "Reagan", age:23, nationality:"Ugandan"}]
console.log(mixedArray);
console.log(mixedArray[6]);
for(items of mixedArray){
    console.log(items, +" " + mixedArray.indexOf(items));
}

//Manipulating An Array
const myCars=['Volvo',"Benz","Kia", "Toyota"];
console.log(myCars);
const numberOfCars= myCars.length;
console.log(numberOfCars);

//PRINTING ELEMENTS OF A LOOP USING INDEXES IN FOR LOOP
console.log('printing elements of an array using indexes')
for(let i=0; i<myCars.length;i++){
    console.log(myCars[i]);

}

console.log('The position of Kia in the array is: ', myCars.indexOf("Kia"));

//ANOTHER WAY
console.log('printing elements of an array without using indexes')
for(let car of myCars){
    console.log(car);
}
//USING A FUNCTIONN TO PRINT CAR AND ITS POSITION
for(let car of myCars){
    function printCarPosition(car){
        const index = myCars.indexOf(car);
        console.log("The position of ",car, "in the array is  " + index);
    }
    printCarPosition(car);
}

//OBJECTs
const myBio={
    fName:"Esther",
    lName:"Namiiro",
    age:24,
    nationality:"Ugandan",
    hobbies:"Tech",
    fullName: function(){
        return this.fName + " " + this.lName;
    }
};
console.log(myBio.fName, "is ",myBio.age, "years old");
// console.log(myBio.values());
console.log(myBio.fullName());

//Real world example
let password = "";

while (password !== "1234"){
    password=prompt("Please enter correct password: ");
}
console.log(password);