"use strict";

let yandexMap;
let onlineCount = 127;


function initYandexMap() {
    
    ymaps.ready(function () {
        
        yandexMap = new ymaps.Map("yandex-map", {
            center: [61.259776, 73.426534], 
            zoom: 12, 
            controls: ['zoomControl', 'fullscreenControl'] 
        });

        
        addEventMarker(61.259776, 73.426534, 'Помощь пожилым людям', 'ул. Ленина, 1', 'social', '#ff4444');
        addEventMarker(61.253776, 73.396534, 'Городской фестиваль', 'Центральная площадь', 'culture', '#ffbb33');
        addEventMarker(61.269776, 73.446534, 'Экологический субботник', 'Городской парк', 'eco', '#00C851');
        addEventMarker(61.245776, 73.416534, 'Помощь приюту животных', 'ул. Энергетиков, 15', 'social', '#ff4444');
        addEventMarker(61.265776, 73.406534, 'Донорская акция', 'пр. Ленина, 40', 'social', '#ff4444');
    });
}

// Функция добавления метки на карту
function addEventMarker(lat, lon, title, address, type, color, time) {
    // Создаём метку
    var placemark = new ymaps.Placemark([lat, lon], {
        balloonContent: `
            <div style="min-width: 200px;">
                <b style="font-size: 16px;">${title}</b><br>
                ${address}<br>
            </div>
        `,
        hintContent: title
    }, {
        preset: 'islands#circleIcon',
        iconColor: color
    });

    // Добавляем метку на карту
    yandexMap.geoObjects.add(placemark);
}



function initSlider() {
    const track = document.querySelector(".slider-track");
    if (!track) return;


    track.innerHTML = track.innerHTML + track.innerHTML;

    let position = 0;

    function moveSlider() {
        position -= 1;
        if (position < -track.scrollWidth / 2) {
            position = 0;
        }
        track.style.transform = `translateX(${position}px)`;
        requestAnimationFrame(moveSlider);
    }

    moveSlider();
}

// ========== 4. ФОРМА РЕГИСТРАЦИИ ==========
function initRegistrationForm() {
    const form = document.getElementById('registrationForm');
    if (!form) return;

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const eventSelect = document.getElementById('eventSelect');
        const eventValue = eventSelect.value;
        const eventText = getEventText(eventValue);

        if (!name || !email || !eventValue) {
            showMessage('Пожалуйста, заполните все поля!', 'error');
            return;
        }

        if (!isValidEmail(email)) {
            showMessage('Введите корректный email!', 'error');
            return;
        }

        showMessage(
            `Спасибо, ${name}!<br>` +
            `Вы зарегистрированы на: ${eventText}<br>` +
            `Подтверждение отправлено на: ${email}<br>` +
            `Номер регистрации: ${generateTicketNumber()}`,
            'success'
        )

        form.reset();
    });
}

// Получаем текст мероприятия
function getEventText(value) {
    const events = {
        'social': 'Помощь пожилым людям',
        'culture': 'Городской фестиваль',
        'eco': 'Экологический субботник'
    };
    return events[value] || 'мероприятие';
}

// Проверка email
function isValidEmail(email) {
    return email.includes('@') && email.includes('.');
}

// Генерация номера билета
function generateTicketNumber() {
    return 'VOL-' + Math.random().toString(36).substr(2, 8).toUpperCase();
}

// ========== 5. ПОКАЗ СООБЩЕНИЙ ==========
function showMessage(text, type) {
    const messageDiv = document.getElementById('registrationMessage');
    if (!messageDiv) return;

    messageDiv.style.display = 'block';
    messageDiv.innerHTML = text;

    messageDiv.style.background = '#ffffff';
    messageDiv.style.color = '#000000';
    messageDiv.style.width = '10px';
    messageDiv.style.padding = '15px';
    messageDiv.style.borderRadius = '25px';
    messageDiv.style.margin = '15px auto';

    // Автоматически скрываем через 7 секунд
    setTimeout(function () {
        messageDiv.style.display = 'none';
    }, 7000);
}



document.addEventListener('DOMContentLoaded', function () {
    console.log('🚀 Запуск приложения...');
    
    initSlider();               // Запускаем слайдер
    initRegistrationForm();      // Запускаем форму
    initYandexMap(); 

    console.log('✅ Всё готово!');
});