document.addEventListener('DOMContentLoaded', function() {
    
    const adminLogoutBtn = document.getElementById('admin-logout');
    if (adminLogoutBtn) {
        adminLogoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (confirm('Вы уверены, что хотите выйти из панели администратора?')) {
                window.location.href = 'index.html';
            }
        });
    }

    const detailButtons = document.querySelectorAll('.action-btn');
    detailButtons.forEach(button => {
        if (button.textContent === 'Подробнее') {
            button.addEventListener('click', function() {
                alert('Открытие деталей заказа (демо)');
            });
        }
    });

    const blockButtons = document.querySelectorAll('.action-btn.small');
    blockButtons.forEach(button => {
        if (button.textContent === 'Заблокировать') {
            button.addEventListener('click', function() {
                if (confirm('Вы уверены, что хотите заблокировать этого пользователя?')) {
                    alert('Пользователь заблокирован (демо)');
                }
            });
        }
    });

    const actionCards = document.querySelectorAll('.action-card');
    actionCards.forEach(card => {
        card.addEventListener('click', function() {
            const action = this.querySelector('span:last-child').textContent;
            alert(`Открытие раздела: ${action} (демо)`);
        });
    });

    console.log('Админ-панель загружена');
});