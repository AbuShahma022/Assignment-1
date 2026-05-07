// Problem 1:
 
const filterEvenNumbers = (even : number[])=>{

return even.filter((even)=> even % 2 === 0)

 }


 //Problem 2:

 const reverseString = (reverseString: string)=>{
   return reverseString.split("").reverse().join("")

 }

 // Problem 3:
 const checkType = (checkType: string | number)=>{
    if (typeof checkType === "string"){
        return "String"

    }else {
        return "Number"
    }

 }

 //Problem 4:

 

 const getProperty=<T,K extends keyof T> (obj:T,key:K) =>{

    return obj[key]

 }

 // Problem 5:

 interface Book {
    title : string ;
    author: string;
    publishedYear: number;
}

const toggleReadStatus = (obj:Book, isRead:boolean=true): Book & {isRead:boolean} =>{
    return {...obj, isRead}

}


//Problem 6:
class Person {
    name: string;
    age: number;
    constructor (name:string, age:number){
        this.name = name;
        this.age =age;
    }
}

class Student extends Person {
    grade: string

    constructor (name:string , age:number, grade:string){
        super(name,age)
        this.grade= grade

    }

getDetails ( ){
    console.log (`"Name : ${this.name}, Age: ${this.age}, Grade: ${this.grade}"`)
}

}

//Problem 7:
const getIntersection = (a:number[],b: number[] )=>{
    let newArray:number[]= []

    for (let i=0; i<a.length;i++){
        for(let j=0; j<b.length;j++){
            if(a[i]===b[j]){
                newArray.push(b[j])
            }
           
        }
        
    }
     return newArray

}

