let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let submit = document.getElementById('submit');

let mood = 'create';
let tmp;

function getTotal() {
    if (price.value != '') {
        let result = (+price.value + +taxes.value + +ads.value) - +discount.value;
        total.innerHTML = result;
        total.style.background = '#16a34a';
    } else {
        total.innerHTML = '';
        total.style.background = '#dc2626';
    }
}

let dataPro;
if (localStorage.product != null && JSON.parse(localStorage.product).length > 0) {
    dataPro = JSON.parse(localStorage.product);
} else {
    dataPro = [
        { title: 'samsung', price: '20000', taxes: '100', ads: '100', discount: '100', total: '20100', count: '1', category: 'phone' },
        { title: 'iphone', price: '100000', taxes: '100', ads: '100', discount: '100', total: '100100', count: '1', category: 'phone' },
        { title: 'laptop', price: '50000', taxes: '100', ads: '100', discount: '100', total: '50100', count: '1', category: 'electronics' }
    ];
    localStorage.setItem('product', JSON.stringify(dataPro));
}

submit.onclick = function() {
    let newPro = {
        title: title.value.toLowerCase(),
        price: price.value,
        taxes: taxes.value || 0,
        ads: ads.value || 0,
        discount: discount.value || 0,
        total: total.innerHTML,
        count: count.value,
        category: category.value.toLowerCase(),
    };

    if (title.value != '' && price.value != '' && category.value != '' && newPro.count <= 100) {
        if (mood === 'create') {
            if (newPro.count > 1) {
                for (let i = 0; i < newPro.count; i++) {
                    dataPro.push(newPro);
                }
            } else {
                dataPro.push(newPro);
            }
        } else {
            dataPro[tmp] = newPro;
            mood = 'create';
            submit.innerHTML = 'Create Product';
            count.style.display = 'block';
        }
        clearData();
    } else {
        alert('Please fill in Title, Price, Category, and ensure Count is 100 or less.');
    }

    localStorage.setItem('product', JSON.stringify(dataPro));
    showData();
};

function clearData() {
    title.value = '';
    price.value = '';
    taxes.value = '';
    ads.value = '';
    discount.value = '';
    total.innerHTML = '';
    count.value = '';
    category.value = '';
}

function showData() {
    getTotal();
    let table = '';
    for (let i = 0; i < dataPro.length; i++) {
        table += `
        <tr>
            <td>${i + 1}</td>
            <td>${dataPro[i].title}</td>
            <td>${dataPro[i].price}</td>
            <td>${dataPro[i].taxes}</td>
            <td>${dataPro[i].ads}</td>
            <td>${dataPro[i].discount}</td>
            <td><strong>${dataPro[i].total}</strong></td>
            <td>${dataPro[i].category}</td>
            <td><button onclick="updateData(${i})" id="update">Update</button></td>
            <td><button onclick="deleteData(${i})" id="delete">Delete</button></td>
        </tr>
        `;
    }
    document.getElementById('tbody').innerHTML = table;

    let btnDelete = document.getElementById('deleteAll');
    if (dataPro.length > 0) {
        btnDelete.innerHTML = `<button onclick="deleteAll()">Delete All (${dataPro.length})</button>`;
    } else {
        btnDelete.innerHTML = '';
    }
}
showData();

function deleteData(i) {
    dataPro.splice(i, 1);
    localStorage.product = JSON.stringify(dataPro);
    showData();
}

function deleteAll() {
    localStorage.clear();
    dataPro.splice(0);
    showData();
}

function updateData(i) {
    title.value = dataPro[i].title;
    price.value = dataPro[i].price;
    taxes.value = dataPro[i].taxes;
    ads.value = dataPro[i].ads;
    discount.value = dataPro[i].discount;
    getTotal();
    count.style.display = 'none';
    category.value = dataPro[i].category;
    submit.innerHTML = 'Update Product';
    mood = 'update';
    tmp = i;
    scroll({ top: 0, behavior: 'smooth' });
}

let searchMood = 'title';

function getSearchMood(id) {
    let search = document.getElementById('search');
    let btnTitle = document.getElementById('btnSearchTitle');
    let btnCategory = document.getElementById('btnSearchCategory');

    if (id == 'btnSearchTitle') {
        searchMood = 'title';
        search.placeholder = 'Search By Title';
        btnTitle.classList.add('active-search');
        btnCategory.classList.remove('active-search');
    } else {
        searchMood = 'category';
        search.placeholder = 'Search By Category';
        btnCategory.classList.add('active-search');
        btnTitle.classList.remove('active-search');
    }
    search.focus();
    search.value = '';
    showData();
}

function searchData(value) {
    let table = '';
    for (let i = 0; i < dataPro.length; i++) {
        let match = searchMood == 'title' 
            ? dataPro[i].title.includes(value.toLowerCase()) 
            : dataPro[i].category.includes(value.toLowerCase());

        if (match) {
            table += `
            <tr>
                <td>${i + 1}</td>
                <td>${dataPro[i].title}</td>
                <td>${dataPro[i].price}</td>
                <td>${dataPro[i].taxes}</td>
                <td>${dataPro[i].ads}</td>
                <td>${dataPro[i].discount}</td>
                <td><strong>${dataPro[i].total}</strong></td>
                <td>${dataPro[i].category}</td>
                <td><button onclick="updateData(${i})" id="update">Update</button></td>
                <td><button onclick="deleteData(${i})" id="delete">Delete</button></td>
            </tr>`;
        }
    }
    document.getElementById('tbody').innerHTML = table;
}
