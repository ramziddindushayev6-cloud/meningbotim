// --- TILLAR LUG'ATI (TRANSLATIONS) ---
const translations = {
    uz: {
        search_placeholder: "Taom nomini yozing...",
        menu_subtitle: "Taomlar Menyusi",
        filter_all: "Hammasi",
        filter_foods: "Taomlar",
        filter_drinks: "Ichimliklar",
        filter_desserts: "Desert",
        filter_salads: "Salad",
        filter_soups: "Sous",
        filter_snacks: "Snacklar",
        order_btn: "Buyurtma berish",
        total_text: "Jami: ",
        // Taomlar
        title_kfc: "KFC", desc_kfc: "Tovuq,",
        title_coffee: "Comichino", desc_coffee: "Tabbiy sut, amerika kofesi",
        title_pizza: "Pizza", desc_pizza: "Mazali pishloqli pitsa",
        title_salad: "Salad", desc_salad: "Yangi uzilgan sabzavotlar",
        title_shashlik: "Shashlik", desc_shashlik: "Qo'y go'shtidan shashlik",
        title_sous: "Sous", desc_sous: "Pomidorli achchiq sous",
        title_strawberry: "Qulupnay", desc_strawberry: "Shirin qulupnayli desert",
        title_osh: "Osh", desc_osh: "An'anaviy to'y oshi"
    },
    ru: {
        search_placeholder: "Введите название блюда...",
        menu_subtitle: "Меню блюд",
        filter_all: "Все",
        filter_foods: "Блюда",
        filter_drinks: "Напитки",
        filter_desserts: "Десерты",
        filter_salads: "Салаты",
        filter_soups: "Соусы",
        filter_snacks: "Закуски",
        order_btn: "Заказать",
        total_text: "Итого: ",
        // Taomlar
        title_kfc: "KFC", desc_kfc: "Курица,",
        title_coffee: "Комичино", desc_coffee: "Натуральное молоко, американо",
        title_pizza: "Пицца", desc_pizza: "Вкусная сырная пицца",
        title_salad: "Салат", desc_salad: "Свежие овощи",
        title_shashlik: "Шашлык", desc_shashlik: "Шашлык из баранины",
        title_sous: "Соус", desc_sous: "Острый томатный соус",
        title_strawberry: "Клубника", desc_strawberry: "Сладкий клубничный десерт",
        title_osh: "Плов", desc_osh: "Традиционный свадебный плов"
    },
    en: {
        search_placeholder: "Type food name...",
        menu_subtitle: "Food Menu",
        filter_all: "All",
        filter_foods: "Foods",
        filter_drinks: "Drinks",
        filter_desserts: "Desserts",
        filter_salads: "Salads",
        filter_soups: "Sauces",
        filter_snacks: "Snacks",
        order_btn: "Order",
        total_text: "Total: ",
        // Taomlar
        title_kfc: "KFC", desc_kfc: "Chicken,",
        title_coffee: "Comichino", desc_coffee: "Natural milk, americano",
        title_pizza: "Pizza", desc_pizza: "Delicious cheese pizza",
        title_salad: "Salad", desc_salad: "Fresh vegetables",
        title_shashlik: "Kebab", desc_shashlik: "Lamb kebab",
        title_sous: "Sauce", desc_sous: "Spicy tomato sauce",
        title_strawberry: "Strawberry", desc_strawberry: "Sweet strawberry dessert",
        title_osh: "Pilaf", desc_osh: "Traditional wedding pilaf"
    }
};

let currentLang = 'uz'; // Boshlang'ich til

function changeLanguage(lang) {
    currentLang = lang;
    
    // Matnlarni o'zgartirish
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.innerText = translations[lang][key];
        }
    });

    // Input placeholderlarini o'zgartirish
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[lang][key]) {
            el.placeholder = translations[lang][key];
        }
    });

    // Jami narxni yangilash (agar ko'rinib turgan bo'lsa)
    updateTotal();
}

function FiltersMenu(category, event){
    // Elementlarni class nomi bo'yicha tanlash uchun oldiga nuqta (.) qo'yish kerak.
    const items = document.querySelectorAll('.menu-item');
    const buttons = document.querySelectorAll('.menu-button');

    // Barcha tugmalardan 'active' class'ini olib tashlash
    buttons.forEach(btn => {
        btn.classList.remove('active');
    });

    // Faqat bosilgan tugmaga 'active' class'ini qo'shish
    // 'event' obyekti funksiyaga argument sifatida berilishi kerak.
    // Agar tugma ichida matn yoki rasm bo'lsa, 'closest' orqali tugmaning o'zini topamiz
    const activeBtn = event.target.closest('.menu-button');
    if (activeBtn) {
        activeBtn.classList.add('active');
    }

    // Hozirda 'category' va 'items' o'zgaruvchilari ishlatilmayapti.
    // Quyida ulardan foydalanib, elementlarni filtrlash logikasini qo'shishingiz mumkin.
    items.forEach(item => {
        // item'laringizda 'data-category' atributi bor deb faraz qilamiz
        if (item.dataset.category === category || category === 'all') {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    }); 
}

document.getElementById('search-input').addEventListener('input', function(event) {
    const searchText = event.target.value.toLowerCase();
    const items = document.querySelectorAll('.menu-item');

    items.forEach(item => {
        const itemText = item.textContent.toLowerCase();
        if (itemText.includes(searchText)) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
});

// --- SAVATCHA VA ZAKAZ QILISH MANTIQI ---

// Jami narxni ko'rsatuvchi oynani yaratish
const totalContainer = document.createElement('div');
totalContainer.style.position = 'fixed';
totalContainer.style.bottom = '20px';
totalContainer.style.right = '20px';
totalContainer.style.backgroundColor = '#28a745';
totalContainer.style.color = 'white';
totalContainer.style.padding = '15px 25px';
totalContainer.style.borderRadius = '30px';
totalContainer.style.fontSize = '20px';
totalContainer.style.fontWeight = 'bold';
totalContainer.style.boxShadow = '0 5px 15px rgba(0,0,0,0.3)';
totalContainer.style.display = 'none'; // Boshida ko'rinmaydi
totalContainer.style.zIndex = '1000';
document.body.appendChild(totalContainer);

let grandTotal = 0;

function updateTotal() {
    const text = translations[currentLang]['total_text'];
    totalContainer.innerText = `${text}${grandTotal.toLocaleString()} so'm`;
    totalContainer.style.display = grandTotal > 0 ? 'block' : 'none';
}

// --- ADMIN PANEL LOGIKASI ---

function openAdmin() {
    const password = prompt("Admin panelga kirish uchun parolni yozing:");
    if (password === "ramziddin200809093") { // Parolni shu yerdan o'zgartirasiz
        document.getElementById('admin-modal').style.display = 'flex';
    } else if (password !== null) {
        alert("Parol noto'g'ri!");
    }
}
function closeAdmin() {
    document.getElementById('admin-modal').style.display = 'none';
}

function saveNewItem() {
    const name = document.getElementById('new-name').value;
    const desc = document.getElementById('new-desc').value;
    const price = document.getElementById('new-price').value;
    const cat = document.getElementById('new-cat').value;
    const imgInput = document.getElementById('new-img');

    if (name && price && imgInput.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const newItem = {
                id: Date.now(), // MUHIM: Har bir taomga vaqt bo'yicha ID beramiz
                name: name,
                desc: desc,
                price: price,
                category: cat,
                image: e.target.result // Rasmni kodga aylantirib saqlaymiz
            };
            
            // LocalStorage ga saqlash
            const storedItems = JSON.parse(localStorage.getItem('myMenu')) || [];
            storedItems.push(newItem);
            localStorage.setItem('myMenu', JSON.stringify(storedItems));

            // Ekranga chiqarish
            renderItem(newItem);
            closeAdmin();
            
            // Inputlarni tozalash
            document.getElementById('new-name').value = '';
            document.getElementById('new-desc').value = '';
            document.getElementById('new-price').value = '';
            imgInput.value = '';
        };
        reader.readAsDataURL(imgInput.files[0]);
    } else {
        alert("Iltimos, nom, narx va rasmni kiriting!");
    }
}

function renderItem(data) {
    const container = document.getElementById('menu-container');
    const div = document.createElement('div');
    // Yangi elementga stil berish uchun mavjud klasslardan birini ishlatamiz
    div.className = 'Ovqatlar01 menu-item'; 
    div.dataset.category = data.category;
    div.id = 'item-' + data.id; // Elementga ID beramiz, keyin topib o'chirish oson bo'ladi
    
    div.innerHTML = `
        <button class="delete-btn" onclick="deleteItem(${data.id})">X</button>
        <img src="${data.image}" alt="${data.name}">
        <h3>${data.name}</h3>
        <p>${data.desc}</p>
        <span class="price">${parseInt(data.price).toLocaleString()} so'm</span>
        <button class="order-btn">Buyurtma berish</button>
    `;
    
    container.appendChild(div);
    setupOrderItem(div); // Yangi elementga buyurtma funksiyasini ulaymiz
}

// YANGI: O'chirish funksiyasi
function deleteItem(id) {
    if(confirm("Rostdan ham bu taomni o'chirmoqchimisiz?")) {
        // 1. LocalStorage dan o'chirish
        let storedItems = JSON.parse(localStorage.getItem('myMenu')) || [];
        storedItems = storedItems.filter(item => item.id !== id); // ID si mos kelmaganlarini olib qolamiz
        localStorage.setItem('myMenu', JSON.stringify(storedItems));

        // 2. Ekrandan o'chirish
        const el = document.getElementById('item-' + id);
        if (el) {
            el.remove();
        }
    }
}

// Sahifa yuklanganda saqlangan taomlarni chiqarish
window.addEventListener('load', () => {
    const storedItems = JSON.parse(localStorage.getItem('myMenu')) || [];
    storedItems.forEach(renderItem);
});

// --- BUYURTMA FUNKSIYASI (REFACTOR) ---
// Bu funksiya har bir taom uchun alohida ishga tushadi
function setupOrderItem(item) {
    const btn = item.querySelector('button');
    const priceEl = item.querySelector('.price');
    
    // Agar tugma yoki narx bo'lmasa, o'tkazib yuboramiz
    if (!btn || !priceEl) return;
    
    // Agar oldin ulangan bo'lsa, qayta ulamaslik uchun
    if(btn.dataset.hasListener) return;
    btn.dataset.hasListener = "true";

    // Narxni raqamga aylantirib olish (masalan "15 000 so'm" -> 15000)
    const price = parseInt(priceEl.innerText.replace(/\D/g, '')) || 0;

    btn.addEventListener('click', function() {
        // Tugmani yashiramiz
        btn.style.display = 'none';

        // Yangi boshqaruv elementlarini yaratamiz (+ 1 -)
        const controls = document.createElement('div');
        controls.className = 'qty-controls';
        controls.innerHTML = `
            <button class="qty-btn minus">-</button>
            <span class="qty-count">1</span>
            <button class="qty-btn plus">+</button>
        `;
        item.appendChild(controls);

        // Hisob-kitobni boshlaymiz
        let qty = 1;
        grandTotal += price;
        updateTotal();

        // + va - tugmalari ishlashi
        const plusBtn = controls.querySelector('.plus');
        const minusBtn = controls.querySelector('.minus');
        const countSpan = controls.querySelector('.qty-count');

        plusBtn.onclick = () => {
            qty++;
            countSpan.innerText = qty;
            grandTotal += price;
            updateTotal();
        };

        minusBtn.onclick = () => {
            qty--;
            grandTotal -= price;
            updateTotal();
            
            if (qty === 0) {
                controls.remove(); // 0 bo'lsa olib tashlaymiz
                btn.style.display = 'inline-block'; // Eski tugmani qaytaramiz
            } else {
                countSpan.innerText = qty;
            }
        };
    });
}

// Mavjud (HTML dagi) taomlarga funksiyani ulash
document.querySelectorAll('.menu-item').forEach(setupOrderItem);