const warehouse = [
	{ id: 1, name: 'Процессор', count: 10 },
	{ id: 2, name: 'Материнская плата', count: 5 },
	{ id: 3, name: 'Оперативная память', count: 20 },
	{ id: 4, name: 'Видеокарта', count: 2 },
	{ id: 5, name: 'Блок питания', count: 8 },
]

const order = [
	{ name: 'Процессор', count: 5 }, 
	{ name: 'Видеокарта', count: 5 },
	{ name: 'Монитор', count: 1 }, 
	{ name: 'Блок питания', count: 10 }, 
	{ name: 'Клавиатура', count: 3 }, 
]

console.log('--- ОТЧЕТ О НЕВОЗМОЖНОСТИ ВЫПОЛНЕНИЯ ЗАКАЗА ---')

order.forEach(orderItem => {
	const stockItem = warehouse.find(item => item.name === orderItem.name)

	if (!stockItem) {
		console.log(`❌ "${orderItem.name}": Такого изделия нет на складе.`)
	} else if (orderItem.count > stockItem.count) {
		let deficit = orderItem.count - stockItem.count
		console.log(
			`⚠️ "${orderItem.name}": Недостаточно (в заказе ${orderItem.count}, на складе ${stockItem.count}). Не хватает: ${deficit} шт.`,
		)
	}
})