let politici = [
	{ name: 'Иванов', votes: 0 },
	{ name: 'Петров', votes: 0 },
	{ name: 'Сидоров', votes: 0 },
	{ name: 'Кузнецов', votes: 0 },
	{ name: 'Попов', votes: 0 },
	{ name: 'Васильев', votes: 0 },
	{ name: 'Соколов', votes: 0 },
	{ name: 'Михайлов', votes: 0 },
	{ name: 'Новиков', votes: 0 },
	{ name: 'Федоров', votes: 0 },
]

for (let i = 0; i < 200; i++) {
	let choices = []
	while (choices.length < 4) {
		let randomIndex = Math.floor(Math.random() * 10)
		if (!choices.includes(randomIndex)) {
			choices.push(randomIndex)
			politici[randomIndex].votes++
		}
	}
}

politici.sort((a, b) => b.votes - a.votes)

console.log('--- РЕЙТИНГ ПОПУЛЯРНОСТИ ПОЛИТИКОВ ---')
politici.forEach((p, index) => {
	console.log(`${index + 1}. ${p.name}: ${p.votes} голосов`)
})