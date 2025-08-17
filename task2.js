
let arr = ["a", "b", "c", "d"];


for (let i in arr) {
	// here it returns the indexes of the array elements
	console.log(`${i} => ${arr[i]}`)
}

for (let i of arr) {
	// here it returns the actual values in the array
	console.log(i)
}


arr.forEach((val, ind, array)=> {
	// uses a callback function and allow to use the indexes, the values nad the actual array
	console.log(`${ind} => ${val}`)
})