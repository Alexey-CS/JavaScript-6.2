// Массивы
    // 1. Добавь друга в список

const friends = ['Катя', 'Игорь',]

friends.push('Саша')

console.log(friends)

    // 2. Добавь товар в корзину

const card = ['Хлеб', 'Молоко',]

card.push('Сыр', 'Молоко')

console.log(card)

    // 3. Удали последний трек

const playlist = ['Трек 1', 'Трек 2', 'Трек 3',]

console.log(playlist.pop())
console.log(playlist)

    // 4. Снять последний предмет из стека

const stack = ['Книга', 'Тетрадь', 'Ручка',]

console.log(stack.pop())
console.log(stack)

    // 5. Поставить задачу в начало массива

const tasks = ['Сделать уборку', 'Позвонить']

tasks.unshift('Проверить почту')

console.log(tasks)

    // 6. Новый посетитель в очередь

const queue = ['Глеб', 'Арина']

queue.unshift('Игорь')

console.log(queue)

    // 7. Обслужить первого в очереди

const queue2 = ['Алина', 'Максим', 'Ольга']

console.log('Был обслужен:', queue2.shift())

console.log('Остались ждать:', queue2)

    // 8. Съесть первый фрукт

const fruits = ['Банан', 'Яблоко', 'Апельсин']

console.log('Съел:', fruits.shift())

console.log('Осталось:', fruits)

    // 9. Проверка наличия пользователя

const users = ['admin', 'manager', 'user']

if (users.includes('guest')) {
    console.log('Доступ разрешен')
} else {
    console.log('Доступ запрещен')
}

    // 10. Проверка, добавлен ли товар

const wishlist = ['Наушники', 'Клавиатура']

if (!wishlist.includes('Мышка'))  {
    console.log('Добавь Мышку в список желаемого') 
}

    // 11. Найди место участника

const players = ['Вася', 'Петя', 'Саша']

const number = players.indexOf('Саша') + 1


console.log(`Саша - игрок №${number}`)

    // 12. Проверка существующего элемента

const files = ['index.html', 'style.css', 'app.js']

const fil = files.indexOf('style.css')

if (fil === -1) {
    console.log('Файл не найден')
} else {
    console.log(`Индекс файла - ${fil}`)
}

    // 13. Сделай красивую строку из массива

const items = ['молоко', 'хлеб', 'сыр']

console.log(items.join())

    // 14. Создай тэги для статьи

const tags = ['javascript', 'frontend', 'beginner']

console.log('#' + tags.join(' #'))

    // 15. Проверь, сколько задач осталось

const tasks2 = ['Уборка', 'Готовка', 'Прогулка']

const tasks2Num = tasks2.length

console.log(`У вас ${tasks2Num} задачи`)

    // 16. Огранич размер очереди

const guests = ['Аня', 'Костя', 'Марк']

const guestsNum = guests.length

if (guestsNum > 5) {
    console.log('Очередь переполнена')
} else {
    console.log('Места еще есть')
}