// 1.Напиши скрипт, який виконає наступні операції.
// Порахує і виведе в консоль кількість категорій в ul#categories, тобто елементів li.item. Вийде 'У списку 3 категорії.'.
// Для кожного елемента li.item в списку ul#categories, знайде і виведе в консоль текст заголовка елемента (тега h2) і кількість елементів в категорії (всіх вкладених в нього елементів li).
// Наприклад, для першої категорії вийде:
// Категорія: Тварини
// Кількість елементів: 4

const categories = document.querySelectorAll(`#categories .item`);
console.log(`У списку ${categories.length} категорії`);
categories.forEach((item) => {
    const title = item.querySelector(`h2`).textContent;
    const itemCount = item.querySelectorAll(`li`).length;
    console.log(`Категорія: ${title}`);
    console.log(`Кількість елементів: ${itemCount}`);
});

// 2.Напиши скрипт, який для кожного елемента масиву ingredients створить окремий li, після чого вставить всі li за одну операцію в список ul.ingredients. Для створення DOM-вузлів використовуй document.createElement()

const ingredients = [
    'Картопля',
    'Гриби',
    'Часник',
    'Помідори',
    'Зелень',
    'Приправи',
];

const ingredientsList = document.querySelector(`#ingredients`);
const items = ingredients.map((ingredients) => {
    const liRef = document.createElement(`li`);
    liRef.textContent = ingredients;
    return liRef;
});

ingredientsList.append(...items)

// 3.Напиши скрипт для створення галереї зображень по масиву даних.
// В HTML є список ul#gallery.
// Використовуй масив об'єктів images для створення тегів img вкладених в li. Для створення розмітки використовуй шаблонні рядки і insertAdjacentHTML().
// Всі елементи галереї повинні додаватися в DOM за одну операцію вставки.
// Додай мінімальне оформлення галереї флексбоксами або грід через css-класи.

const images = [
    {
        url:
            'https://images.pexels.com/photos/140134/pexels-photo-140134.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
        alt: 'White and Black Long Fur Cat',
    },
    {
        url:
            'https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
        alt: 'Orange and White Koi Fish Near Yellow Koi Fish',
    },
    {
        url:
            'https://images.pexels.com/photos/219943/pexels-photo-219943.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
        alt: 'Group of Horses Running',
    },
];

const galleryList = document.querySelector(`#gallery`);
const galleryMap = images.map(({ url, alt }) =>
    `<li class="gallery-item">
        <img class="gallery-img" src="${url}" alt="${alt}"/>
      </li>`).join('');

galleryList.insertAdjacentHTML('beforeend', galleryMap);

// Лічильник складається зі спана і кнопок, які повинні збільшувати і зменшувати значення лічильника на 1.
// Створи змінну counterValue в якій буде зберігається поточне значення лічильника.
// Створи функції increment і decrement для збільшення і зменшення значення лічильника.
// Додай слухачі кліків на кнопки, виклики функцій та оновлення інтерфейсу

let counterValue = 0;
const decrementButn = document.querySelector(`#counter [data-action="decrement"]`);
const incrementButn = document.querySelector(`#counter [data-action="increment"]`);
const valueEl = document.querySelector(`#value`);

function render() {
    valueEl.textContent = counterValue;
}

function increment() {
    counterValue += 1;
    render();
}

function decrement() {
    counterValue -= 1;
    render();
}

incrementButn.addEventListener(`click`, increment);
decrementButn.addEventListener(`click`, decrement);