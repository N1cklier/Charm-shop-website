// Данные товаров с правильными путями к изображениям
const productsData = {
    perfume: [
        {
            id: 1,
            name: "Dilis Classic",
            price: 1890,
            image: "images/products/perfume/dilis-classic-main.jpg",
            images: [
                "images/products/perfume/dilis-classic-main.jpg",
                "images/products/perfume/dilis-classic-2.jpg"
            ],
            category: "perfume",
            description: "Белорусско-французская парфюмерия с нотами жасмина, ванили и сандала. Стойкий аромат, который сохраняется до 8 часов.",
            inStock: true,
            volume: "100 мл"
        },
        {
            id: 2,
            name: "Trussardi My Name", 
            price: 2499,
            image: "images/products/perfume/trussardi-my-name.jpg",
            category: "perfume",
            description: "Восточные цветочные ароматы с нотками фиалки и амбры. Изысканный парфюм для особых случаев.",
            inStock: true,
            volume: "75 мл"
        }
    ],
    cosmetics: [
        {
            id: 3,
            name: "Aromika Fresh Ozone",
            price: 450,
            image: "images/products/cosmetics/aromika-fresh-ozone.jpg",
            category: "cosmetics", 
            description: "Мужской шампунь 3 в 1, 800 мл для ежедневного ухода. Освежающий аромат озона.",
            inStock: true,
            volume: "800 мл"
        },
        {
            id: 4,
            name: "Aromika Fresh Energy",
            price: 450, 
            image: "images/products/cosmetics/aromika-fresh-energy.jpg",
            category: "cosmetics",
            description: "Мужской шампунь 3 в 1, 800 мл с витаминами для бодрости и энергии.",
            inStock: false,
            volume: "800 мл"
        }
    ],
    underwear: [
        {
            id: 5,
            name: "Бюстгальтер бельё",
            price: 890,
            image: "images/products/underwear/byustgalter.jpg",
            category: "underwear",
            description: "Качественное бельё производства Беларусь из натуральных тканей. Комфорт и надежность.",
            inStock: true,
            size: "S-L"
        },
        {
            id: 6,
            name: "Комплект белья",
            price: 1200,
            image: "images/products/underwear/komplekt-bele.jpg", 
            category: "underwear",
            description: "Элегантные комплекты из натуральных тканей. Идеальное сочетание комфорта и стиля.",
            inStock: true,
            size: "XS-XXL"
        },
        {
            name: "Will be soon"
        }
    ]
};

// ОСНОВНЫЕ ФУНКЦИИ

// Открывает модальное окно входа
function openModal() {
    document.getElementById('loginModal').style.display = 'block';
}

// Закрывает модальное окно входа
function closeModal() {
    document.getElementById('loginModal').style.display = 'none';
}

// Загружает данные товара на страницу product.html
function loadProductData() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    
    if (!productId) {
        console.error('ID товара не указан');
        return;
    }
    
    // Ищем товар по ID во всех категориях
    let product = null;
    for (const category in productsData) {
        product = productsData[category].find(p => p.id === productId);
        if (product) break;
    }
    
    if (product) {
        updateProductInfo(product);
        updateProductImages(product);
        updateProductFeatures(product);
        document.title = `${product.name} - Магазин "Шарм"`;
    } else {
        document.getElementById('productTitle').textContent = 'Товар не найден';
    }
}

// Обновляет основную информацию о товаре
function updateProductInfo(product) {
    document.getElementById('productTitle').textContent = product.name;
    document.getElementById('productCategory').textContent = getCategoryName(product.category);
    document.getElementById('productStock').textContent = product.inStock ? 'В наличии' : 'Нет в наличии';
    document.getElementById('productStock').className = `stock-status ${product.inStock ? 'in-stock' : 'out-of-stock'}`;
    document.getElementById('productPrice').textContent = `${product.price} ₽`;
    document.getElementById('productDescription').innerHTML = `<p>${product.description}</p>`;
}

// Обновляет изображения товара
function updateProductImages(product) {
    const mainImage = document.getElementById('mainProductImage');
    const thumbnailGallery = document.getElementById('thumbnailGallery');
    
    if (mainImage) {
        mainImage.src = product.image;
        mainImage.alt = product.name;
    }
    
    if (thumbnailGallery) {
        // Используем массив изображений или создаем из одного основного
        const images = product.images || [product.image];
        
        let thumbnailsHTML = '';
        images.forEach((imgSrc, index) => {
            thumbnailsHTML += `
                <img src="${imgSrc}" alt="${product.name} ${index + 1}" 
                     class="thumbnail ${index === 0 ? 'active' : ''}">
            `;
        });
        
        thumbnailGallery.innerHTML = thumbnailsHTML;
    }
    
    // Переинициализируем галерею после обновления изображений
    initProductGallery();
}

// Обновляет характеристики товара
function updateProductFeatures(product) {
    const featuresContainer = document.getElementById('productFeatures');
    if (!featuresContainer) return;
    
    let featuresHTML = `
        <div class="feature-item">
            <span>Категория:</span>
            <span>${getCategoryName(product.category)}</span>
        </div>
        <div class="feature-item">
            <span>Наличие:</span>
            <span>${product.inStock ? 'В наличии' : 'Нет в наличии'}</span>
        </div>
    `;
    
    if (product.volume) {
        featuresHTML += `
            <div class="feature-item">
                <span>Объем:</span>
                <span>${product.volume}</span>
            </div>
        `;
    }
    
    if (product.size) {
        featuresHTML += `
            <div class="feature-item">
                <span>Размер:</span>
                <span>${product.size}</span>
            </div>
        `;
    }
    
    featuresContainer.innerHTML = featuresHTML;
}

// Возвращает русское название категории
function getCategoryName(category) {
    const categories = {
        'perfume': 'Парфюмерия',
        'cosmetics': 'Косметика', 
        'underwear': 'Бельё'
    };
    return categories[category] || category;
}

// Инициализирует галерею товара (увеличение изображения)
function initProductGallery() {
    const mainImage = document.getElementById('mainProductImage');
    const thumbnails = document.querySelectorAll('.thumbnail');
    
    if (!mainImage) return;
    
    // Обработчик клика по миниатюрам
    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', function() {
            thumbnails.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            mainImage.src = this.src;
        });
    });
    
    // Увеличение изображения по клику
    mainImage.addEventListener('click', function() {
        // Проверяем, не открыто ли уже модальное окно
        if (document.querySelector('.image-overlay')) {
            return;
        }
        
        const overlay = document.createElement('div');
        overlay.className = 'image-overlay';
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.95);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
            cursor: pointer;
        `;
        
        const imgContainer = document.createElement('div');
        imgContainer.style.cssText = `
            position: relative;
            cursor: default;
            max-width: 90vw;
            max-height: 90vh;
            display: flex;
            justify-content: center;
            align-items: center;
        `;
        
        const img = document.createElement('img');
        img.src = this.src;
        img.alt = this.alt;
        img.style.cssText = `
            max-width: 100%;
            max-height: 100%;
            object-fit: contain;
            border-radius: 10px;
            box-shadow: 0 0 30px rgba(0,0,0,0.5);
            pointer-events: none;
            display: block;
        `;
        
        // Кнопка закрытия
        const closeBtn = document.createElement('div');
        closeBtn.innerHTML = '×';
        closeBtn.style.cssText = `
            position: absolute;
            top: -20px;
            right: -20px;
            color: white;
            font-size: 30px;
            cursor: pointer;
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: rgba(0,0,0,0.7);
            border-radius: 50%;
            transition: all 0.3s ease;
            z-index: 10001;
            border: 2px solid white;
        `;
        
        closeBtn.addEventListener('mouseenter', function() {
            this.style.background = 'rgba(255,0,0,0.7)';
            this.style.transform = 'scale(1.1)';
        });
        
        closeBtn.addEventListener('mouseleave', function() {
            this.style.background = 'rgba(0,0,0,0.7)';
            this.style.transform = 'scale(1)';
        });
        
        const closeModal = function() {
            if (document.body.contains(overlay)) {
                document.body.removeChild(overlay);
                // Удаляем обработчики событий
                document.removeEventListener('keydown', handleEsc);
            }
        };
        
        closeBtn.addEventListener('click', function(e) {
            e.stopPropagation(); // Предотвращаем всплытие события
            closeModal();
        });
        
        imgContainer.appendChild(img);
        imgContainer.appendChild(closeBtn);
        overlay.appendChild(imgContainer);
        document.body.appendChild(overlay);
        
        // Обработчик ESC
        const handleEsc = function(e) {
            if (e.key === 'Escape') {
                closeModal();
            }
        };
        
        document.addEventListener('keydown', handleEsc);
        
        // Закрытие по клику на overlay (но не на содержимое)
        overlay.addEventListener('click', function(e) {
            if (e.target === overlay) {
                closeModal();
            }
        });
        
        // Предотвращаем закрытие при клике на содержимое
        imgContainer.addEventListener('click', function(e) {
            e.stopPropagation();
        });
        
        // Автоматическое масштабирование для очень больших изображений
        setTimeout(() => {
            const imgElement = imgContainer.querySelector('img');
            const naturalWidth = imgElement.naturalWidth;
            const naturalHeight = imgElement.naturalHeight;
            
            // Если изображение больше экрана, дополнительно масштабируем
            if (naturalWidth > window.innerWidth || naturalHeight > window.innerHeight) {
                imgElement.style.maxWidth = '85vw';
                imgElement.style.maxHeight = '85vh';
            }
        }, 100);
    });
}

// Инициализирует каталог товаров
function initCatalogPage() {
    const productsGrid = document.getElementById('productsGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const sortSelect = document.getElementById('sortSelect');
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');
    const pageInfo = document.getElementById('pageInfo');
    
    if (!productsGrid) return;
    
    let currentCategory = 'all';
    let currentSort = 'name';
    let currentPage = 1;
    const productsPerPage = 6;
    
    // Получение отфильтрованных и отсортированных товаров
    function getFilteredAndSortedProducts() {
        let filtered = [];
        
        if (currentCategory === 'all') {
            filtered = [...productsData.perfume, ...productsData.cosmetics, ...productsData.underwear];
        } else {
            filtered = productsData[currentCategory] || [];
        }
        
        // Сортировка
        switch(currentSort) {
            case 'name':
                filtered.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'price-low':
                filtered.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                filtered.sort((a, b) => b.price - a.price);
                break;
        }
        
        return filtered;
    }
    
    // Отрисовка товаров
    function renderProducts() {
        const allProducts = getFilteredAndSortedProducts();
        const startIndex = (currentPage - 1) * productsPerPage;
        const endIndex = startIndex + productsPerPage;
        const pageProducts = allProducts.slice(startIndex, endIndex);
        
        productsGrid.innerHTML = pageProducts.map(product => `
            <div class="product-card" onclick="location.href='product.html?id=${product.id}'">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="price">${product.price} ₽</div>
                <span class="stock-status ${product.inStock ? 'in-stock' : 'out-of-stock'}">
                    ${product.inStock ? 'В наличии' : 'Нет в наличии'}
                </span>
            </div>
        `).join('');
        
        const totalPages = Math.ceil(allProducts.length / productsPerPage);
        pageInfo.textContent = `Страница ${currentPage} из ${totalPages}`;
        
        prevBtn.disabled = currentPage === 1;
        nextBtn.disabled = currentPage === totalPages || totalPages === 0;
    }
    
    // Обработчики событий
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentCategory = this.dataset.category;
            currentPage = 1;
            renderProducts();
        });
    });
    
    sortSelect.addEventListener('change', function() {
        currentSort = this.value;
        currentPage = 1;
        renderProducts();
    });
    
    prevBtn.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            renderProducts();
        }
    });
    
    nextBtn.addEventListener('click', () => {
        const allProducts = getFilteredAndSortedProducts();
        const totalPages = Math.ceil(allProducts.length / productsPerPage);
        
        if (currentPage < totalPages) {
            currentPage++;
            renderProducts();
        }
    });
    
    renderProducts();
}

// ИНИЦИАЛИЗАЦИЯ ПРИ ЗАГРУЗКЕ СТРАНИЦЫ

document.addEventListener('DOMContentLoaded', function() {
    // Закрытие модального окна при клике вне его
    window.onclick = function(event) {
        const modal = document.getElementById('loginModal');
        if (event.target === modal) {
            closeModal();
        }
    }
    
    // Обработчик формы обратной связи
    const formGrid = document.querySelector('.form-grid');
    if (formGrid) {
        formGrid.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Сообщение отправлено! Мы свяжемся с вами в ближайшее время.');
            this.reset();
        });
    }
    
    // Обработчик формы входа (демо-режим)
    const loginForm = document.querySelector('.login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Вход выполнен успешно! (демо-режим)');
            closeModal();
        });
    }
    
// Анимация бургер-меню
const burgerMenu = document.querySelector('.burger-menu');
if (burgerMenu) {
    burgerMenu.addEventListener('click', function() {
        const navMenu = document.querySelector('.nav-menu');
        navMenu.classList.toggle('active');
        
        // Анимация превращения в крестик
        this.classList.toggle('active');
    });
}
    
    // Инициализация страниц
    if (document.querySelector('.product-page')) {
        loadProductData();
        initProductGallery();
    }
    
    if (document.getElementById('productsGrid')) {
        initCatalogPage();
    }
});