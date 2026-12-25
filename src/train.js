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

// console.log('======================MIT task N =========================')

// function palindromCheck(soz) {
// 	let teskari = soz.split('').reverse().join('')
// 	if (teskari === soz) {
// 		return true
// 	} else {
// 		return false
// 	}
// }
// const natija = palindromCheck('level')

// console.log(natija)

console.log('======================MIT task O =========================')

function yigindi(numbers) {
	const result = numbers.reduce((total, curValue) => {
		if (typeof curValue === 'number') {
			return total + curValue
		}
		return total
	}, 0)
	return result
}

console.log(yigindi([1, 7, 3, { value: true }, 9, 8, 7, 'salom', 9, 2, 5, 3]))
