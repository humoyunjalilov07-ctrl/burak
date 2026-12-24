// console.log("======================MIT task M =========================")

// function getSquareNumbers(numbers) {
// 	const result = []

// 	for (const n of numbers) {
// 		const obj = {
// 			number: n,
// 			square: n * n,
// 		}

// 		result.push(obj)
// 	}

// 	return result
// }

// console.log(getSquareNumbers([1, 7, 3, 9, 8, 7, 9, 2, 5, 3]))

console.log('======================MIT task N =========================')

function palindromCheck(soz) {
	let teskari = soz.split('').reverse().join('')
	if (teskari === soz) {
		return true
	} else {
		return false
	}
}
const natija = palindromCheck('level')

console.log(natija)
