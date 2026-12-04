    //  #1

// let number = Number(prompt("enter number"));
// console.log(number);
// let sums = 0;
// for(let i = 0; i <= number; i++)
//     sums += i;
// console.log("sum of numbers from 1 to "+ number + " is " + sums)

//    #2

// for(let i = 1; i <=50; i++){
//     console.log(i)
//     if(i % 2 === 0) console.log("this number is even");
//     else console.log("this number is odd")
// }


//   #3
// let number = Number(prompt("enter number: "));
// for(let i = 1; i <=10; i++){
//     console.log(i * number);
// }

//    #4

// let number = Number(prompt("enter number:"));
// while(number >= 0 ){
//     console.log(number);
//     number--;
// }
// console.log("დასრულდა");

//    #5
// let fruits = ["Apple", "Banana", "Orange", "Kiwi", "Mango"];
// console.log(fruits.length);
// console.log(fruits[0]);
// console.log(fruits[fruits.length - 1]);
// for(let i = 0; i < fruits.length; i++)
//     console.log(fruits[i]);


//    #6
// let numbers = [12, 5, 8, 20, 3];
// console.log(numbers);
// numbers.push(11);   //ელემენტის ბოლოში დამატება
// console.log(numbers);
// numbers.unshift(9);   //თავში ელემენტის ჩამატება
// console.log(numbers);
// numbers.pop();     //ბოლო ელემენტის წაშლა
// console.log(numbers);
// numbers.shift();   // პირველი ელემენტის წაშლა
// console.log(numbers);
// console.log(numbers.includes(20));
// console.log(numbers);


//    #7
// let numbers = [4, 15, 22, 7, 30, 11, 8, 19];
// console.log(numbers);
// let evenCount = 0;
// let oddCount = 0;
// for(let i = 0; i < numbers.length; i++){
//     if(numbers[i] % 2 === 0 ) evenCount++;
//     else oddCount++;
// }
// console.log("in this array is " + evenCount + " even nuumber and "+ oddCount + " odd number");

//    #8
// let numbers = [3, 4 , 1, 6, 0, -7, -2, 4];
// console.log(numbers);
// let positive = 0;
// let negative = 0;
// for(let i = 0; i < numbers.length; i++){
//     if(numbers[i] >= 0 ) positive++;      //  0 მივაკუთვნე დადებით რიცხვებს
//     else negative++;
// }
// console.log("there is " + positive + " positive number and " + negative + " negative number");

//    #9
// let numbers = [25, 40, 15, 60, 35];
// let sum = 0;
// let average = 0;
// for(let i = 0; i < numbers.length; i++){
//     sum += numbers[i];
//     average = sum/numbers.length;
// }
// console.log("sum of numbers is " + sum);
// console.log("average of those numbers is : " + average);

//    #10 
// let names =  ["Ana", "Giorgi", "Nika", "Mari", "Luka"];
// let enteredName = prompt("enter any human name: ");
// if(names.includes(enteredName) == true) console.log("სტუდენტი მოიძებნა");
// else console.log("სტუდენტი ვერ მოიძებნა");

//    #11
// let groupA = ["Ana", "Nika", "Luka"];
// let groupB = ["Mari", "Giorgi", "Saba"];
// let concated = groupA.concat(groupB);
// console.log(concated);
// for(let i = 0; i < concated.length; i++)
//     console.log(concated[i]);
// console.log(concated.join(", "))

//    #12
// let colors = ["Red", "Green", "Blue", "Yellow", "Black", "White"];
// console.log(colors.slice(0, 3));
// console.log(colors.slice(colors.length-2, colors.length));
// console.log(colors.splice(1, 2, "orange"))   // წაიჭლება 1 ინდექსიდან დაწყებული პირველი ორი ელემენტი და დაემატება ახალი ფერი
// console.log(colors);





