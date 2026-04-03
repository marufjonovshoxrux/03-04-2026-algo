const patients = [
	{
		fio: 'Иванов Иван Иванович',
		birthYear: 1950,
		address: 'ул. Ленина, 5',
		disease: 'Гипертония',
	},
	{
		fio: 'Петрова Анна Сергеевна',
		birthYear: 1985,
		address: 'ул. Пушкина, 12',
		disease: 'Гастрит',
	},
	{
		fio: 'Сидоров Петр Петрович',
		birthYear: 1963,
		address: 'пер. Тихий, 3',
		disease: 'Артрит',
	},
	{
		fio: 'Кузнецова Ольга Павловна',
		birthYear: 1945,
		address: 'ул. Садовая, 21',
		disease: 'Диабет',
	},
	{
		fio: 'Смирнов Алексей Игоревич',
		birthYear: 2000,
		address: 'пр. Мира, 44',
		disease: 'Орви',
	},
]

const currentYear = new Date().getFullYear()

console.log(`--- СПИСОК ПАЦИЕНТОВ СТАРШЕ 60 ЛЕТ (на ${currentYear} год) ---`)

let count = 0

patients.forEach(patient => {
	let age = currentYear - patient.birthYear

	if (age >= 60) {
		count++
		console.log(`Пациент №${count}:`)
		console.log(`- ФИО: ${patient.fio}`)
		console.log(`- Возраст: ${age} лет (род. в ${patient.birthYear})`)
		console.log(`- Адрес: ${patient.address}`)
		console.log(`- Диагноз: ${patient.disease}`)
    console.log('-----------------------------')
		
	}
})

console.log(`Всего найдено больных старше 60 лет: ${count}`)