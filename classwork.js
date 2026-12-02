//     #1

// let arr = [3, 8, 1, 9];
// let result = 0;
// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] > 2) {
//     result = result + arr[i] * i;
//   }
// }
// console.log(result);

// answer: 35


//     #2
// let nums = [10, 20, 30, 40];
// nums.push(nums[0] + nums[3]);
// nums.shift();
// nums.unshift(nums.length);
// nums.pop();
// console.log(nums);
// console.log(nums.length);

// first answer: [4, 20, 30, 40]
// second answer: 4


//     #3
// let n = 1234;
// let s = 0;
// while (n > 0) {
//   s = s + n % 10;    
//   n = Math.floor(n / 10);   
// }
// console.log(s);

// answer: 10


//     #4
// let words = ["sun", "moon", "star"];
// let text = "";
// for (let i = words.length - 1; i >= 0; i--) {
//   text = text + words[i].toUpperCase().slice(0, 2);
// }
// console.log(text);

// answer: STMOSU


//     #5
// let prices = [5, 12, 7, 20];
// let total = 0;
// for (let i = 0; i <= prices.length; i++) {
//   total = total + prices[i];
// }
// console.log(total);

//დაიბეჭდება NaN
//შეცდომა არის fro loop-ში 
// i <= prices.length;-ის მაგივრად უნდა იყოს i < prices.length;


//    #6
// let numbers = [2, 4, 6, 8];
// let i = 0;
// while (i < numbers.length) {
//   numbers[i] = numbers[i] * 2;
// }
// console.log(numbers);

//დაიბეჭდება 4
//შეცდომა არის ის რომ i გამოცხადებულია მარტო ერთხელ ციკლის გარეთ, შემდეგში კი მისი გაზრდა არ ხდება
//while ციკლი გადავწეროთ for ციკლში ან while-ში ჩავამატოთ ბოლოს i++


//     #7
// let array = [14, 7, 32, 25, 9];
// let max = array[0];
// let min = array[0];
// for(let i = 1; i < array.length; i++){
//     if(array[i] < min ) min = array[i];
//     if(array[i] > max ) max = array[i];
// }
// console.log("min ellement is " + min);
// for(let i = 0; i < array.length; i++){
//     if(array[i]==min) console.log(i);
//     if(array[i] == max ) console.log(i);
// }
// console.log("max element is " + max)


//    #8
// let numbers = [3, 5, 3, 8, 5, 9, 8];
// let unique = [];
// let count = 0;
// for(let i = 0; i < numbers.length; i++){
//     if(!unique.includes(numbers[i]))
//         unique.push(numbers[i])
// }
// console.log(unique);


//    #9

// let numbers;
// let array = [];
// while(numbers !== 0) {
//     array.push(numbers)
//     numbers =  Number(prompt("enter any number and anter 0 to stop"));
// }
// if(array.length === 0) {
//         console.log("no numbers entered");
// }
// else {
//     console.log(array);
//     console.log(array.length);
//     let max = array[0];
//     for(let i = 1; i < array.length; i++){
//         if(array[i] > max) 
//             max = array[i];
//     }
//     console.log(max);
// }

//    #10

// let fib = [0, 1];
// for(let i = 0; i < 8; i++){
//     fib.push(fib[i] + fib[i+1])
// }
// console.log(fib);
// let sum = 0;
// for(let i = 0; i < fib.length; i++){
//     if(i % 2 == 0) 
//         sum += fib[i];
// }
// console.log("sum of even indexed element is " + sum);



//    bonus 1

// let arr = [1, 2, 3, 4, 5, 6];
// let k = 2;
// for(let i =0; i < k; i++){
//     let shifted = arr.shift();
//     console.log(shifted);
//     arr.push(shifted);
// }
// console.log(arr);


//    bonus 2




