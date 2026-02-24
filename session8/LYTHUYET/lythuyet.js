//HOF
let handleSum = (callback) =>{
    console.log(callback(1,2));
};

handleSum((a,b) => {
    return a + b;
});

//forEach()
let listNumber = [10, 20, 30, 100, -20];
// for (let i = 0; i < listNumber.length; i++){
//     console.log(listNumber[i]);
// }

listNumber.forEach((item, index, array) =>{
    console.log(`${index} : ${item}`);
    console.log(array);
});

//map(): mục đích tạo ra mảng mới
let newArray = listNumber.map((number, index) => {
    return number *= 2;
}); // thay vì dùng for *2

console.log(newArray);

//filter
let so = [1, 2, 3, 4];
let newSo = so.filter((item, index, arr) => {
    return item % 2 === 0;
});
console.log(newSo);

//reduce
// let sumSo = so.reduce((acc, current, index, array) => {
//     return (acc += current);
// },0);

console.log(sumSo);