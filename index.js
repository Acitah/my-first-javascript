let name='esther';
console.log('hello world');

let items=['balls','cars','dolls','girls'];
console.log(items.length)
console.log(items[3])

let student=prompt('Enter your name');
let marks=(prompt('Enter your marks'));

console.log(student, + " " + marks,('marks'))
if (marks>=80){
    console.log('grade A')
}else if(marks>=75){
    console.log('grade B+')
}else if(marks>=70){
    console.log('grade B')
}else if(marks>=65){
    console.log('grade C+')
}else if(marks>=60){
    console.log('grade D+')
}else if(marks>=55){
    console.log('grade D')
}else if(marks>=50){
    console.log('grade E')
}else{
    console.log('F, you failed')
}