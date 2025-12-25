emailjs.init('OK9oQ89g3MS5scwbx');

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('newsletter-form');
    const messageDiv = document.getElementById('form-message');

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const email = document.getElementById('email').value;

        // Валидация email
        if (!validateEmail(email)) {
            showMessage('Пожалуйста, введите корректный e‑mail.', 'error');
            return;
        }

        // Блокировка кнопки и индикация отправки
        const submitBtn = form.querySelector('button');
        submitBtn.disabled = true;
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Отправляется...';

        // Отправка через EmailJS
        emailjs.send('service_7edvaco', 'template_abc123', {
            email: email
        })
        .then(function(response) {
            // Успех
            showMessage(
                `Приглашение отправлено на ${email}! Проверьте папку «Входящие» (и «Спам»).`,
                'success'
            );
            form.reset();
        }, function(error) {
            // Ошибка
            console.error('EmailJS Error:', error);
            showMessage(
                'Ошибка отправки. Попробуйте позже или напишите нам напрямую.',
                'error'
            );
        })
        .finally(function() {
            // Всегда разблокируем кнопку
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        });
    });

    // Функция валидации email
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    // Функция отображения сообщений
    function showMessage(text, type) {
        messageDiv.textContent = text;
        messageDiv.className = type;

        // Автоматическое скрытие через 5 сек
        setTimeout(() => {
            messageDiv.textContent = '';
            messageDiv.className = '';
        }, 5000);
    }
});

// Получаем элементы
const modal = document.getElementById('myModal');
const btn = document.getElementById('openModalBtn');
const span = document.getElementsByClassName('close')[0];

// Открываем окно при клике на кнопку
btn.onclick = function() {
    modal.style.display = 'block';
}

// Закрываем при клике на крестик
span.onclick = function() {
    modal.style.display = 'none';
}

// Закрываем при клике вне окна
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

function openTab(evt, tabName) {
    // Скрываем все вкладки
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(tab => tab.classList.remove('active'));

    // Убираем активный класс у кнопок
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => btn.classList.remove('active'));

    // Показываем текущую вкладку и добавляем класс активной кнопки
    document.getElementById(tabName).classList.add('active');
    evt.currentTarget.classList.add('active');
}


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});