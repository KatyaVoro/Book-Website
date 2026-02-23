
const el = document.getElementById("table");

let tableToInject = ``;

function renderTable() {
    Gdata.forEach(
        (book) => {
            tableToInject += `
        <div class="table-row">
        <div class="cell">${book.id}</div>
        <div class="cell">${book.title}</div>
        <div class="cell">${book.price} $</div>
        <div class="cell trash-cell"><i class="fa-solid fa-trash"></i></div> 
        </div>
    `
        }
    )
    el.innerHTML = tableToInject

    // Add click event to each row for selected state and show book title
    const rows = el.querySelectorAll('.table-row');
    rows.forEach(row => {
        row.addEventListener('click', function() {
            rows.forEach(r => r.classList.remove('selected'));
            this.classList.add('selected');
            const titleCell = this.querySelectorAll('.cell')[1];
            const bookTitle = titleCell ? titleCell.textContent : '';
            const sideBox = document.querySelector('.side-box');
            sideBox.innerHTML = `<h2>${bookTitle}</h2>`;
        });
    });
}