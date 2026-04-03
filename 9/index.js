function recursiveMultiply(a, b) {
	if (b === 1) {
		return a
	}

	if (b === 0) {
		return 0
	}

	return a + recursiveMultiply(a, b - 1)
}

const num1 = 5
const num2 = 4
const result = recursiveMultiply(num1, num2)

console.log(
	`Результат умножения ${num1} на ${num2} без оператора '*': ${result}`,
)