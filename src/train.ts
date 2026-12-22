interface SquareResult {
	number: number
	square: number
}

function getSquareNumbers(numbers: number[]): SquareResult[] {
	const result: SquareResult[] = []

	for (const n of numbers) {
		const obj: SquareResult = {
			number: n,
			square: n * n,
		}

		result.push(obj)
	}

	return result
}

console.log(getSquareNumbers([1, 7, 3, 9, 8, 7, 9, 2, 5, 3]))
