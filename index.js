//  problem 1
// let a=3
// let b=3
// let str="269-665"
// let [arr1,arr2]= str.split("-")
// if (arr1.length==a && arr2.length==b) {
//     console.log("Yes");
// }else{
//     console.log("No");
// }

//problem2
// let n= 7
// let arr=[1,2,0,4,0,5,6]
// let reversedArr=[]
// let lastZero=0
// for (let i = 0; i < arr.length; i++) {
//     if (arr[i]==0) {
//         let start = lastZero === 0 ? 0 : lastZero + 1;
//         reversedArr.push(...arr.slice(start,i).reverse())
//         reversedArr.push(0)
//         lastZero = i;
//     }
// }
// reversedArr.pop()
// reversedArr.reverse()
// reversedArr.push(0)
// reversedArr.push(...arr.slice(lastZero + 1));
// console.log(reversedArr);

// problem3
// let n=3
// let arr=[1,2,3]
// let count=0
// for (let i = 0; i < arr.length; i++) {
//     for (let j = 0; j < arr.length; j++) {
//         if (arr[i]+1 == arr[j]) {
//             count++
//             break;
//         }
//     }
// }
// console.log(count);

// problem 4
// let arr=[1,2,3,4,5]
// let reverseCount=arr.length-1
// for (let i = 0; i < arr.length ; i++) {
//     if (i!=0) {
//         reverseCount--
//     }
//     if (i==reverseCount) {
//         console.log(arr[i]);
//         break
//     }
//     console.log(arr[i]);
//     console.log(arr[reverseCount]);
// }

// problem 5
// let arr=[4,1,3,10,8]
// let max=arr[arr.length-1]
// let min=arr[0]
// let minPostition
// let maxPostition
// console.log(arr);
// for (let i = 0; i < arr.length; i++) {
//     if (arr[i]>max) {
//         max=arr[i]
//         maxPostition=i
//     }
//     if (arr[i]<min) {
//         min=arr[i]
//         minPostition=i
//     }
// }
// arr[maxPostition]=min
// arr[minPostition]=max
// console.log(arr);

// problem 6
// let arr=[20,1,9,4]
// let sum
// let minSum
// for (let i = 0; i <= arr.length -1; i++) {
//     for (let j = i+1; j <= arr.length -1; j++) {
//         if (j==i+1) {
//             sum = arr[i] + arr[j] + (j+1) - (i+1)
//         }
//         let newSum=arr[i] + arr[j] + (j+1) - (i+1)
//         if (newSum<sum) {
//             minSum=newSum
//         }
//     }
// }
// console.log(minSum);

// problem 7
// let arr=[5,6,2,3,2]
// let min=arr[0]
// for (let i = 0; i < arr.length; i++) {
//     if(min>arr[i]){
//         min = arr[i]
//     }
// }
// console.log(min , arr.indexOf(min)+1);
