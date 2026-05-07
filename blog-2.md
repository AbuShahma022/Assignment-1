# How do Pick and Omit utility types prevent code duplication while creating specialized "slices" of a master interface?How this keeps your code DRY (Don't Repeat Yourself)

**Pick and Omit** utility type is specific in typescript. It helping to special scenario where we require specific field from interface. Pick use for to choose specific field from an interface and create new type and Omit use for reduce some field for previous interface and create a type with remaining value. for example
```ts
interface Iuser {
    name: string;
    age: number;
    email: string;
    password: string;
}

type credentials = Pick<Iuser, "email" | "password">

type credential = Omit<Iuser, "name" | "age">


```
As we can see that **Pick and Omit** help us select or remove specific properties from an existing type without creating another type with duplicate properties. This helps maintain the **DRY (Don't Repeat Yourself)** principle by reducing repeated code
