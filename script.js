// console.log(window.locationbar); //проверка наличия адресной строки
// console.log(window.innerWidth); //внутренняя ширина окна браузера
// console.log(window.innerHeight); // внутренняя высота окна браузера
// console.log(screen.width); //  ширина экрана 
// console.log(screen.height); // высота экрана
// console.log(screen.availWidth); //возвращает ширину экрана пользователя без доп панелей
// console.log(screen.availHeight); //высота экрана пользователя без доп панелей
// console.log(screen.colorDepth); //глубина цвета

// навигатор не надежный и устаревший
// console.log(navigator.language); //язык браузера
// console.log(navigator.appName); // название браузера
// console.log(navigator.appCodeName); //кодовое название браузера
// console.log(navigator.onLine); //подключен ли браузер к интернету
// console.log(navigator.platform); // операционная система
// console.log(navigator.userAgent); // общая инфа о клиенте 
// location.href = 'https://newlxp.ru/dashboard'; //перенпровление пользователя

// alert('Сообщение')//окно с предупреждением
// confirm('Есть ли вам 18 лет?');//окно с подтверждением
// prompt('Введите свое имя');//окно с предложением ввода

// find('ipsum');//находит и выделяет фрагмент текста

// print();//открывает печать
// window.open('','_blank','width=200,height=200')//открывает окно вспл.

// let newWindow=window.open('','_blank','width=200,height=200');
// newWindow.moweTo(200,100);

// window.document.write('<h1>Заголовок</h1>');
// setTimeout(()=>{
//     alert('Прошло 3 секунды');
// },3000);

// let count = 0;
// let timerID = setInterval(() => {
//     if (count <=10) {
//     document.write(count)
//     count++;
//     }else{
//         clearInterval(timerID);
//     }
// }, 1000); //идет как таймер и каждую секунду добовляет по 1 цифре от 1 до 10

// практическая 1
// let newWindow = window.open('', '_blank', 'width=300,height=200');
// setTimeout(() => {
//     newWindow.document.write('<p>шаг 1</p>');
// }, 2000);
// setTimeout(() => {
//     newWindow.document.write('<p>шаг 2</p>');
// }, 5000);
// setTimeout(() => {
//     newWindow.document.write('<p>шаг 3</p>');
// }, 8000);
// setTimeout(() => {
//     window.location.href ='https://newlxp.ru/dashboard';
// }, 3000);

// let color= prompt('какой цвет фона вы хотите')
// document.body.style.backgroundColor=color;

// let color = prompt('какую тему ты хочешь:светлая/темная');
// if (color === 'темная') {
//   document.body.style.backgroundColor = 'darkblue';
//   document.body.style.color = 'white';
// } else if (color === 'светлая') {
//   document.body.style.backgroundColor = 'lightblue';
// }


// console.log(document.body.childNodes);//возвращает все дочерние узлы
// let div = document.body.childNodes[1];
// console.log(div.childNodes); // все дочерние узлы
// console.log(div.nodeType); // тип узла
// console.log(div.nodeName); // название узла
// console.log(div.parentNode); // родительский узел


// Пара 3 поиск элементов 
// document.body.childNodes[1];
// document.getElementById('block'); // поиск по id
// console.log(document.getElementById('block'))
// document.getElementsByTagName('li') // поиск элементов по тегу
// console.log(document.getElementsByTagName('li'))
// document.getElementsByTagName('li')[0].style.color='red'
// let li=document.getElementsByTagName('li')
// for (let i= 0; i < li.length; i++ ) {
//     li[i].style.color = 'red';
// }
//     document.getElementsByClassName('text')// поиск по классу
//     let texts= document.getElementsByClassName('text')
//     texts[0].style.color ='green'

// document.querySelector('button'); // находит первый элемент по селектору 
// document.querySelector('button').style.backgroundColor = 'red';
// let buttons= document.querySelectorAll('button') // находим все элементы по селектору 
// for (let button  of buttons) {
//     button.style.backgroundColor = 'blue';
// }

// let cards = document.querySelectorAll('.card');
// for (let i = 0; i < cards.length; i++){
//   cards[i].style.backgroundColor='lightgreen';
//   cards[i].style.border = '1px solid green';
// }

// let active = document.querySelector('.card.active')
// active.style.backgroundColor = 'pink';
// active.style.border = '2px solid red';

// let activimg = active.querySelector('img');
// activimg.style.width = '250px'

// Пара 4 Изменение и добавлениме содержимого сайта 
// let div = document.querySelector('div')
// console.log(div.innerHTML); //внутренее содержимое 
// div.innerHTML += '<p> Абзац</p>'; //Добавить или заменить строку (если написать += веведет и заголовок и абзац, а есл и без + то будет просто абзац)
// let userInputn = confirm('Вы хотите увидеть картинку с котом?');
// if (userInputn) {
//     div.innerHTML= 
//     '<img src= "https://i.pinimg.com/236x/36/ec/32/36ec325671b3e4b81c0afa958a0641e4.jpg">'
// }


// let div = document.querySelector('div')
// console.log(div.innerHTML); //внутренее содержимое 
// console.log(div.outerHTML); //внутреннее содержимое + сам эдемент 

// let h1 = document.querySelector('h1');
// console.log(h1.textContent); //текстовый контент элемента
// h1.textContent = 'Новый заголовок';

// let h1 = document.querySelector('h1');
// let username = prompt('Введите свое имя:')
// h1.textContent = (Привет, ${username})


// let h1 = document.querySelector('h1');
// h1.hidden =false;

// let h1 = document.querySelector('h1');
// setInterval(() => {
//     h1.hidden =!h1.hidden
// }, 1000);


// let img = document.querySelector('img');
// setInterval(() => {
//     img.hidden =!img.hidden
// }, 100);

// задание 
// let products = prompt('сколько товаров?');
// let cards = document.getElementById('cards');

// for (let i = 1; i <= products; i++){
//   let name = prompt(введите название товара ${i});
//   let price = prompt(введите цену товара ${i});
//   cards.innerHTML += <div>название: ${name}<br>цена: ${price}</div>;
// }

// 14.02
// let div =document.createElement('h1');//создание элемента
// div.textContent='Заголовок';
// //методы  вставки
// document.body.append(div);
// let li=document.createElement('li');
// li.textContent='hello';
// let ul = document.queryselector('ul');
// //ul. append(li); // добавление элемента в конец списка 
// //ul.prepend(11); // добавление элемента в начало списка 
// //ul.before(11); // добавление элемента перед списком 11 
// // ul.after(1i); // добавление элемента после списка
// //ul.replacewith(11); // элемент заменяет список
// u1. insertadjacentHTML ('beforebegin', '<11>3</11›'); // добавление элемента перед списком
// ul.insertAdjacentHTML(' afterbegin','<1i>4</11>');// добавление элемента в начало списка
// ul.insertAdjacentHTML('beforeend','<1i>5</l1›');// добавление элемента в конец списка
// ul. insertAdjacentHTML ('afterend', ' <11>6</l1›'); // добавление элемента после списка
// доп задание
// const products = [
//     { title: "Яблоко", price: 500 },
//     { title: "Груша", price: 1200 },
//     { title: "Слива", price: 300 }
// ];
// let box = document.getElementById('block');
// if (!box) {
//     console.error('элемент с id "продукт" не найден');
// } else {
//     for (let product of products) {
//         let productCard = document.createElement('div');
//         productCard.innerHTML = `<h3>${product.title}</h3><p>${product.price} рублей</p>`;
//         box.append(productCard);
//     }
// }
// кт1
// const numbers=[];
// let index=0
// for (let i=0;i<30;i++){
//     numbers.push(Math.floor(Math.random()*100));
// };
// let table=document.createElement('table')
// for (let row = 0; row < 5; row++) {
//             const tr = document.createElement('tr');

//    for (let col = 0; col < 6; col++) {
//                 const td = document.createElement('td');
//                 const value = numbers[index++];
//                 td.textContent = value;
//                 if (value >= 50) {
//                     td.classList.add('pink');
//                 }
//                  tr.append(td);
//    }

// table.append(tr);
//             }
//         document.body.append(table);

// 21.01
// let h1=document.createElement('h1');
// h1.textContent='Hello';
// document.body.append(h1);
// h1.className='title';
// // <h1 class='title>'Hello'</h1>
// console.log(h1.className);
// // Методы объекта classList
// console.log(h1.classList) //список классов элемента в виде строки
// h1.classList.add('red');//добавление нового класса
// h1.classList.remove('title');//удаление класса
// h1.classList.contains('red'); //проверка наличия класса
// console.log(h1.classList.contains('red'));//проверка наличия класса
// h1.classList.toggle('green')//добавляет класс,если его нет,иначе удаляет

// тема светлая и темная
// setTimeout(()=>{
// let userInput = confirm('Включить темную тему?')
// if (userInput){
//     document.body.classList.remove('light');
//     document.body.classList.add('dark');
// }
// },200);

//  доп задание:
//  let movies = document.querySelectorAll('.movie');
//     for (let i = 0; i < movies.length; i++) {
//         let stars = movies[i].textContent.split(' ')[0].length;
//         if (stars === 5) {
//             movies[i].classList.add('top');
//         } else if (stars >= 3) {
//             movies[i].classList.add('good');
//         } else {
//             movies[i].classList.add('bad');
//         }
//     }

// кт2
const cats = [
    {
        "name": "Лара",
        "img_link": "https://www.friendforpet.ru/api/sites/default/files/2021-09/167200DD-A44F-4845-8D4D-ACCFC180165A.jpeg",
        "age": 8,
        "rate": 7,
        "favourite": false,
        "description": "Лара – шотландская вислоухая, у нее остеохондродисплазия. Лара спокойная, очень ласковая и контактная. Болезнь не лечится и специального ухода не нужно.",
        "id": 1
    },
    {
        "name": "Базиль",
        "img_link": "https://www.friendforpet.ru/api/sites/default/files/2022-01/064AEBCB-45EC-4CE7-AB13-C65F10F00B7B.jpeg",
        "age": 2,
        "rate": 10,
        "favourite": false,
        "description": "Внимательный, активный и ласковый. Любит играть, катать мяч, и мурчать на пледе рядом с людьми! Прилично воспитан, приучен к лотку. Вакцинирован, имеет ветеринарный паспорт.",
        "id": 2
    },
    {
        "name": "Риш",
        "img_link": "https://www.friendforpet.ru/api/sites/default/files/2022-01/_DM34706.JPG",
        "age": 1,
        "rate": 10,
        "favourite": true,
        "description": "Риш любит лесенки, канаты. Очень активный и дружелюбный кот. Риш полностью здоров, привит, кастрирован. Использует лоточек и очень аккуратен.",
        "id": 3
    },
    {
        "name": "Элли",
        "img_link": "https://www.friendforpet.ru/api/sites/default/files/2022-01/1_25.jpg",
        "age": 4,
        "rate": 8,
        "favourite": false,
        "description": "Элли обладает мягким и добрым характером. Очень любит всевозможные лакомства и вкусно покушать. Не доверяет людям, потребуется время, чтобы стать ей другом. Приучена к лотку и когтеточке",
        "id": 4
    },
    {
        "name": "Чарли",
        "img_link": "https://www.friendforpet.ru/api/sites/default/files/2022-01/%D0%BB%D0%B5%D0%B2%D0%B83_%D0%B0%D0%BB%D0%B5%D0%BA%D1%81.jpg",
        "age": 1,
        "rate": 8,
        "favourite": false,
        "description": "Чёрно-белый юный котофилософ очень любит размышлять и быть наедине. Пока что не доверяет людям, не агрессивный. Ладит с другими животными, приучен к лотку и когтеточке",
        "id": 5
    },
    {
        "name": "Стефани",
        "img_link": "https://www.friendforpet.ru/api/sites/default/files/2022-01/4_30.jpg",
        "age": 6,
        "rate": 9,
        "favourite": false,
        "description": "Прелестная Стефани – трогательная, добродушная и очень-очень общительная девочка как никто другой нуждается в заботе и любви. Приучена к лотку и когтеточке",
        "id": 6
    },
    {
        "name": "Дуся",
        "img_link": "https://www.friendforpet.ru/api/sites/default/files/2022-02/B1444207-6EE3-4BA4-97F7-2F9666AE2F63.jpeg",
        "age": 1,
        "rate": 9,
        "favourite": false,
        "description": "Дусеньке около 1 года с небольшим, здорова, привита, стерилизована. Лоточек и когтеточку знает прекрасно. Очень общительная и нежная, хочет постоянного внимания.",
        "id": 7
    },
    {
        "name": "Бруно",
        "img_link": "https://www.friendforpet.ru/api/sites/default/files/2022-01/IMG-20211223-WA0049.jpg",
        "age": 1,
        "rate": 10,
        "favourite": false,
        "description": "Очаровательный активный кот Бруно, находится в постоянном движении! Очаровательный и ласковый кот. Приучен к лотку, ладит с другими котами, привит.",
        "id": 8
    },
    {
        "name": "Лара",
        "img_link": "https://www.friendforpet.ru/api/sites/default/files/2022-01/%D1%81%D0%B2%D0%B5%D1%82%D0%BB%D1%8F%D1%87%D0%BE%D0%BA4_%D0%B0%D0%BB%D0%B5%D0%BA%D1%81.jpg",
        "age": 1,
        "rate": 9,
        "favourite": true,
        "description": "Немного боязливый, но очень добрый и нежный кот Светлячок. Приучен к лотку и когтеточке, ладит с детьми, привит. Станет вам хорошим другом",
        "id": 9
    }
]
const kotiki = document.getElementById("cats");
for (let i = 0; i < cats.length; i++) {
    let cat = cats[i];
    let ageWord;
    let lastTwo = cat.age % 100;
    let last = cat.age % 10;
    if (lastTwo >= 11 && lastTwo <= 14) {
        ageWord = "лет";
    } else if (last === 1) {
        ageWord = "год";
    } else if (last >= 2 && last <= 4) {
        ageWord = "года";
    } else {
        ageWord = "лет";
    }
    let stars = "";
    for (let j = 1; j <= 10; j++) {
        if (j <= cat.rate) {
            stars += "★";
        } 
    }
    let card = document.createElement("div");
    if (cat.favourite) {
        card.className = "cat fav";
    } else {
        card.className = "cat";
    }
    card.innerHTML = `
        <img src="${cat.img_link}" alt="${cat.name}" width="200">
        <h3>${cat.name}</h3>
        <p>Возраст: ${cat.age} ${ageWord}</p>
        <p>Рейтинг: ${stars}</p>
        <p>${cat.description}</p>
    `;
    kotiki.appendChild(card);
}