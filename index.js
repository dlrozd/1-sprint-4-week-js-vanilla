// СТАРЫЙ способ (до ES6)
function createObject1(key, value) {
    let obj = {}
    obj[key] = value // сначала создаем объект, потом добавляем свойство
    return obj
}

// НОВЫЙ способ (с вычисляемыми свойствами)
function createObject2(key, value) {
    return {
        [key]: value // сразу используем переменную как имя свойства
    }
}

console.log(createObject2('car', 'Audi')) // { car: 'Audi' }


// Представь, что у тебя форма, где пользователь может выбрать тип аккаунта
const accountType = 'premium' // это может быть 'basic', 'premium', 'pro'

const user1 = {
    name: 'Mikko',
    [`${accountType}Features`]: true, // станет premiumFeatures: true
    [`${accountType}Price`]: 50 // станет premiumPrice: 50
}

console.log(user1)
// { name: 'Mikko', premiumFeatures: true, premiumPrice: 50 }


// Когда нужно трансформировать данные с бэкенда
const dataFromAPI = [
    { id: 1, name: 'Laptop', price: 800 },
    { id: 2, name: 'Phone', price: 500 }
]

// Создаем объект где ключ = id товара
const productsById = {}
dataFromAPI.forEach(product => {
    productsById[product.id] = product // используем id как ключ
})

console.log(productsById)
// { 1: { id: 1, name: 'Laptop', price: 800 }, 2: { id: 2, name: 'Phone', price: 500 } }

// Или через вычисляемые свойства в reduce:
const productsMap = dataFromAPI.reduce((acc, product) => ({
    ...acc,
    [product.id]: product
}), {})


const user = {
    name: 'Janne',
    age: 30,
    city: 'Järvenpää'
}

// Object.keys() - только ключи
console.log(Object.keys(user))
// ['name', 'age', 'city']

// Object.values() - только значения
console.log(Object.values(user))
// ['Janne', 30, 'Järvenpää']

// Object.entries() - пары [ключ, значение]
console.log(Object.entries(user))
// [['name', 'Janne'], ['age', 30], ['city', 'Järvenpää']]


const products = {
    laptop: 800,
    phone: 500,
    tablet: 300,
    watch: 200
}

// Найти все продукты дороже 400€
const expensiveProducts = Object.entries(products)
    .filter(([name, price]) => price > 400)
    .map(([name, price]) => `${name}: ${price}€`)

console.log(expensiveProducts)
// ['laptop: 800€', 'phone: 500€']


const grades = { math: 5, english: 4, programming: 5, finnish: 3 }

// Посчитать среднюю оценку
const average = Object.values(grades).reduce((sum, grade) => sum + grade, 0) / Object.values(grades).length

console.log(average) // 4.25


// Создание Map
const myMap = new Map()

// Добавление данных
myMap.set('name', 'Pekka')
myMap.set(123, 'число как ключ')
myMap.set(true, 'булево как ключ')

// Получение данных
console.log(myMap.get('name')) // 'Pekka'
console.log(myMap.get(123)) // 'число как ключ'

// Проверка наличия
console.log(myMap.has('name')) // true

// Размер
console.log(myMap.size) // 3

// Удаление
myMap.delete(123)


// Кэширование результатов fetch запросов
const cache = new Map()

async function fetchUser(userId) {
    // Проверяем, есть ли уже в кэше
    if (cache.has(userId)) {
        console.log('Взяли из кэша')
        return cache.get(userId)
    }

    // Если нет - делаем запрос
    const response = await fetch(`https://api.example.com/users/${userId}`)
    const data = await response.json()

    // Сохраняем в кэш
    cache.set(userId, data)
    return data
}

// Это невозможно с обычным Object!
const user13 = { name: 'Matti' }
const user2 = { name: 'Liisa' }

const userRoles = new Map()
userRoles.set(user13, 'admin')
userRoles.set(user2, 'user')

console.log(userRoles.get(user13)) // 'admin'
console.log(userRoles.get(user2)) // 'user'

// Пример - счетчик событий
const eventCounter = new Map()

function trackEvent(eventName) {
    const count = eventCounter.get(eventName) || 0
    eventCounter.set(eventName, count + 1)
}

trackEvent('click')
trackEvent('scroll')
trackEvent('click')
trackEvent('click')

console.log(eventCounter)
// Map(2) { 'click' => 3, 'scroll' => 1 }

const mySet = new Set()

// Добавление
mySet.add(1)
mySet.add(2)
mySet.add(2) // не добавится, уже есть
mySet.add(3)

console.log(mySet) // Set(3) { 1, 2, 3 }

// Проверка
console.log(mySet.has(2)) // true

// Размер
console.log(mySet.size) // 3

// Удаление
mySet.delete(2)
console.log(mySet) // Set(2) { 1, 3 }


const numbers = [1, 2, 3, 2, 4, 3, 5, 1, 6]

// Способ 1: через Set и обратно в массив
const uniqueNumbers = [...new Set(numbers)]
console.log(uniqueNumbers) // [1, 2, 3, 4, 5, 6]

// Способ 2: через Array.from()
const uniqueNumbers2 = Array.from(new Set(numbers))
console.log(uniqueNumbers2) // [1, 2, 3, 4, 5, 6]

const blogPost1 = ['javascript', 'react', 'frontend']
const blogPost2 = ['javascript', 'nodejs', 'backend']
const blogPost3 = ['react', 'frontend', 'css']

// Собираем все уникальные теги
const allTags = new Set([...blogPost1, ...blogPost2, ...blogPost3])
console.log([...allTags])
// ['javascript', 'react', 'frontend', 'nodejs', 'backend', 'css']

const visitors = new Set()

function trackVisitor(userId) {
    visitors.add(userId)
    console.log(`Всего уникальных посетителей: ${visitors.size}`)
}

trackVisitor('user_123')
trackVisitor('user_456')
trackVisitor('user_123') // не увеличит счетчик
trackVisitor('user_789')

console.log(visitors.size) // 3

const registeredEmails = new Set()

function registerUser(email) {
    if (registeredEmails.has(email)) {
        return 'Ошибка: Email уже зарегистрирован!'
    }

    registeredEmails.add(email)
    return 'Успешно зарегистрирован!'
}

console.log(registerUser('matti@email.com')) // Успешно
console.log(registerUser('liisa@email.com')) // Успешно
console.log(registerUser('matti@email.com')) // Ошибка: Email уже зарегистрирован!


// С массивами
const arr1 = [1, 2, 3]
const arr2 = [4, 5, 6]
const combined = [...arr1, ...arr2]
console.log(combined) // [1, 2, 3, 4, 5, 6]

// С Set
const mySet = new Set([1, 2, 3])
const array = [...mySet]
console.log(array) // [1, 2, 3]

// С объектами
const user = { name: 'Ville', age: 25 }
const updatedUser = { ...user, city: 'Helsinki' }
console.log(updatedUser)
// { name: 'Ville', age: 25, city: 'Helsinki' }


// ========== ВЫЧИСЛЯЕМЫЕ СВОЙСТВА ==========
const key = 'username'
const obj = { [key]: 'Mikko' } // { username: 'Mikko' }

// ========== OBJECT МЕТОДЫ ==========
const data = { a: 1, b: 2, c: 3 }
Object.keys(data)    // ['a', 'b', 'c']
Object.values(data)  // [1, 2, 3]
Object.entries(data) // [['a', 1], ['b', 2], ['c', 3]]

// ========== MAP ==========
const map = new Map()
map.set('key', 'value')
map.get('key')  // 'value'
map.has('key')  // true
map.size        // 1

// ========== SET ==========
const set = new Set([1, 2, 2, 3])
console.log(set) // Set(3) { 1, 2, 3 }
set.add(4)
set.has(2)  // true
set.size    // 4

// ========== SPREAD ОПЕРАТОР ==========
const arr = [1, 2, 3]
const newArr = [...arr, 4, 5] // [1, 2, 3, 4, 5]
