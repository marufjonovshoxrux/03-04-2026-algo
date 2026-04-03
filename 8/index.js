const respondents = [
	{ fio: 'Иванов И.И.', city: 'Ташкент', status: 1 },
	{ fio: 'Петров П.П.', city: 'Самарканд', status: 0 },
	{ fio: 'Сидоров С.С.', city: 'Ташкент', status: 1 },
	{ fio: 'Алиев А.А.', city: 'Бухара', status: 1 },
	{ fio: 'Смирнов С.А.', city: 'Самарканд', status: 1 },
	{ fio: 'Каримов Д.Б.', city: 'Ташкент', status: 0 },
]

let cityStats = {}

respondents.forEach(person => {
	if (!cityStats[person.city]) {
		cityStats[person.city] = { users: 0, total: 0 }
	}

	cityStats[person.city].total++
	if (person.status === 1) {
		cityStats[person.city].users++
	}
})

let maxTendency = -1
let worstCity = ''

for (let city in cityStats) {
	let stats = cityStats[city]
	let tendency = stats.users / stats.total // Коэффициент тенденции

	if (tendency > maxTendency) {
		maxTendency = tendency
		worstCity = city
	}
}

console.log(`Город с максимальной тенденцией: ${worstCity}`)
console.log(`Процент употребляющих: ${(maxTendency * 100).toFixed(2)}%`)