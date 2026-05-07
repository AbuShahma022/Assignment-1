# Why is any labeled a "type safety hole," and why is unknown the safer choice for handling unpredictable data and the concept of type narrowing.

In typescript there is extra primitive type added beside javascript. **any** type and **unknown** type is belong to typescript. This two type use for specific situation . Those almost like similar but there are differences. 

any type is labeled as type safety hole. Reason behind is it disable type safety and manipulate it without warning. for example
```ts
let Name:any = "sourab"
Name = 12 //name take number
//another example
function people (data:any){
  return data.toUpperCase()

}
people(12) 
```
in code example we can see **any** type is disable type safety and we can use that variable without any warning and manipulate that variable with different method because of disable type safety. It will give error during run time.

If we use **unknown** then the situation will be different. **unknown** type force to type check before manipulate with different method. for example

```ts
function people (data:unknown){
  return data.toUpperCase() //throw error before runtime

}
people(12) 
//correct
function people (data:unknown){
  if (typeof data === "string"){
    return data.toUpperCase()
  }

}
```
On that example we can see that if we try any method in that varible without check type for perform further action it will give error during compile time and force to check.
During the type check for unknown type we narrow down the type and take action according to that time . this concept call type narrowing. Because unknown can be anything but for further action we narrow down the type from multiple type and take further action.