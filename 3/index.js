const productIncomes = [
	1000, 2000, 1500, 3000, 1200, 800, 2500, 1800, 900, 3100, 1400, 2200, 1700,
	2800, 1100, 950, 2600, 1900, 1050, 3200,
];

let workers = [
	{
		name: 'Иван',
		salary: 50000,
		participation: [1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0],
	},
	{
		name: 'Максим',
		salary: 30000,
		participation: [0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1],
	},
	{
		name: 'Сергей',
		salary: 100000,
		participation: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
	},
];

workers.forEach(worker => {
	let totalContribution = 0

	worker.participation.forEach((participates, index) => {
		if (participates === 1) {
			totalContribution += productIncomes[index]
		}
	})

	worker.value = totalContribution / worker.salary
});

workers.sort((a, b) => a.value - b.value);

console.log('Список работников (от худшего к лучшему):')
workers.forEach((w, i) => {
	console.log(
		`${i + 1}. ${w.name} — Коэффициент ценности: ${w.value.toFixed(4)}`,
	)
})
