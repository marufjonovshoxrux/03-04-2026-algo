const rainfall = [30, 25, 40, 15, 10, 5, 8, 12, 20, 35, 45, 50]

const monthNames = [
	'Январь',
	'Февраль',
	'Март',
	'Апрель',
	'Май',
	'Июнь',
	'Июль',
	'Август',
	'Сентябрь',
	'Октябрь',
	'Ноябрь',
	'Декабрь',
]

let minRain = rainfall[0];
let dryMonthIndex = 0;

for (let i = 1; i < rainfall.length; i++) {
	if (rainfall[i] < minRain) {
		minRain = rainfall[i]; 
		dryMonthIndex = i;
	}
}

console.log(
	`Самый сухой месяц: ${monthNames[dryMonthIndex]} (осадков: ${minRain} мм)`,
)