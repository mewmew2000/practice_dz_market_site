document.addEventListener('DOMContentLoaded', function() {

    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productName = this.closest('.product-card').querySelector('.product-name').textContent;

            this.textContent = '✓ Добавлено';
            this.style.backgroundColor = '#27ae60';
            
            setTimeout(() => {
                this.textContent = 'В корзину';
                this.style.backgroundColor = '#3498db';
            }, 2000);
            
            alert(`Товар "${productName}" добавлен в корзину!`);
        });
    });

    const filterSelects = document.querySelectorAll('.filter-select');
    filterSelects.forEach(select => {
        select.addEventListener('change', function() {
            console.log('Фильтр изменён:', this.value);
        });
    });
});