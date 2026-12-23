document.addEventListener('DOMContentLoaded', function() {

    const logoutBtn = document.getElementById('logout');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (confirm('Вы уверены, что хотите выйти?')) {
                window.location.href = 'index.html';
            }
        });
    }

    const editBtn = document.querySelector('.edit-btn');
    if (editBtn) {
        editBtn.addEventListener('click', function() {
            alert('Функция редактирования профиля (демо)');
        });
    }

    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            alert('Товар добавлен в корзину!');
        });
    });

    const username = localStorage.getItem('username') || 'Пользователь';
    const userGreeting = document.getElementById('username');
    if (userGreeting) {
        userGreeting.textContent = username;
    }
});