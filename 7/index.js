const students = [
	{ firstName: 'Иван', lastName: 'Иванов', gender: 'М', age: 19, course: 1 },
	{ firstName: 'Мария', lastName: 'Петрова', gender: 'Ж', age: 20, course: 2 },
	{ firstName: 'Иван', lastName: 'Сидоров', gender: 'М', age: 21, course: 2 },
	// ... и так далее до 2000 записей
]

let courseStats = {
	1: { males: 0, total: 0 },
	2: { males: 0, total: 0 },
	3: { males: 0, total: 0 },
	4: { males: 0, total: 0 },
	5: { males: 0, total: 0 },
}

let maleNames = {}
let femaleNames = {}

students.forEach(s => {
	courseStats[s.course].total++
	if (s.gender === 'М') {
		courseStats[s.course].males++
		maleNames[s.firstName] = (maleNames[s.firstName] || 0) + 1
	} else {
		femaleNames[s.firstName] = (femaleNames[s.firstName] || 0) + 1
	}
})

let maxPercent = -1
let bestCourse = 0

for (let course in courseStats) {
	let stats = courseStats[course]
	if (stats.total > 0) {
		let percent = (stats.males / stats.total) * 100
		if (percent > maxPercent) {
			maxPercent = percent
			bestCourse = course
		}
	}
}

function getMostPopular(namesObj) {
	let maxCount = 0
	let popularName = ''
	for (let name in namesObj) {
		if (namesObj[name] > maxCount) {
			maxCount = namesObj[name]
			popularName = name
		}
	}
	return popularName
}

console.log(
	`Курс с наибольшим процентом мужчин: ${bestCourse} (${maxPercent.toFixed(2)}%)`,
)
console.log(`Самое распространенное мужское имя: ${getMostPopular(maleNames)}`)
console.log(
	`Самое распространенное женское имя: ${getMostPopular(femaleNames)}`,
)