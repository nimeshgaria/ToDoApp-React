// use desconstructor sperad and rest operator and private variable
export  function sum(){

const listofString = ["f","s","c"];
const listB = [...listofString];

    function changingList(){

        console.log(`List B is printed  ${listB}`);
        listB[0] = ["test"];

        console.log(`Mutated List B is printed  ${listB}`);
        console.log(`List of String is printed  ${listofString}`);

    }
    changingList();
    /*
    function minus(number){
        
         // if using const value still changing
        return function(a,b){
            return (a-b) + number-2;
        }
    }
    const outer = minus(4);
    const outer2 = minus(2);
    console.log(`this had a = 5 and b = 2, number = 4 and now : ${outer(5,2)}`);
    console.log(outer2(6,1));



    function printArrow(val){
        return {
            a: () => val+= 1,
            b: () => val-= 1 
        }
    }

    const arr1= printArrow(10);
    console.log(arr1.a());
    */

    function t(sum,a,b){
        return sum(a,b);
    }

    function sum(a,b){
        return a+b;
    }

    console.log(t(sum,2,4));



    const user = {name : "Utsav" , age: 23};
    
    const listuser = [ "message array" , 1];

    function userProfile(text){
        console.log(`Name : ${this.name} and message is : ${text}, age is ${this.age}   `)
    }

    userProfile.call(user, "Hey");
    userProfile.apply(user, listuser);

       
    async function testPromise(){
        try
        {
            const [carts, users, posts] = await Promise.all([
                fetch(`https://dummyjson.com/carts/1`).then(data=> data.json()),
                fetch(`https://dummyjson.com/users/2`).then(data=> data.json()),
                fetch(`https://dummyjson.com/posts/3`).then(data=> data.json())
            ]);
           
        return {carts, users, posts};
        }
        catch(error){
            console.log(error);
        }
    }
    testPromise()
    .then(data=> console.log(data))
    .catch(error => console.log(error));

   /* testPromise()
    .then(data=> console.log(data))
    .catch(error => console.log(error));
*/
    } 





