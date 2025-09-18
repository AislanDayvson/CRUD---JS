let arrayProducts = JSON.parse(localStorage.getItem("products")) || [] 
let editItem = null

function registerProduct(){ 
    const NAME = document.getElementById("productName").value.trim();
    const QUANTITY = document.getElementById("productQuantity").value;
    const PRICE = document.getElementById("productPrice").value;
    const CATEGORY = document.getElementById("productCategory").value;
    const ORIGIN = document.getElementById("productOrigin").value;
    const BATCH = document.getElementById("productBatch").value.trim();
    const VALIDITY = document.getElementById("productValidity").value;

    if (!NAME || !QUANTITY || !PRICE || !CATEGORY || !ORIGIN || !BATCH || !VALIDITY) {
      alert("Preencha corretamente os campos");
      return;
    }
    if (QUANTITY <= 0) {
      alert("A quantidade precisa ser maior que 0.");
      return;
    }
    if (PRICE <= 0) {
      alert("O preço precisa ser maior que 0.");
      return;
    }

    const PRODUCT = {NAME, QUANTITY, PRICE, CATEGORY, ORIGIN, BATCH, VALIDITY, DATE: getCurrentDate()}

    arrayProducts.push(PRODUCT)
    console.log(arrayProducts)
    localStorage.setItem("products", JSON.stringify(arrayProducts))
    clearFormFields();
    updateTable()
}

function deleteSingleProduct(index){ 
    const CONFIRM_DELETE = confirm('Tem certeza que deseja deletar este produto?')
    if(index >= 0 && index < arrayProducts.length && CONFIRM_DELETE){
        arrayProducts.splice(index, 1)
        localStorage.setItem("products", JSON.stringify(arrayProducts))
        updateTable()
    }
}

function editProduct(index){
    const product = arrayProducts[index];
    document.getElementById('editProductName').value = product.NAME;
    document.getElementById('editProductQuantity').value = product.QUANTITY;
    document.getElementById('editProductPrice').value = product.PRICE;
    document.getElementById('editProductCategory').value = product.CATEGORY;
    document.getElementById('editProductOrigin').value = product.ORIGIN;
    document.getElementById('editProductBatch').value = product.BATCH;
    document.getElementById('editProductValidity').value = product.VALIDITY;
    document.getElementById('editModal').style.display = 'block';
    editItem = index
}

function saveEdit(event) {
  event.preventDefault();
  const INDEX = editItem;
  arrayProducts[INDEX] = {
    NAME: document.getElementById('editProductName').value,
    QUANTITY: document.getElementById('editProductQuantity').value,
    PRICE: document.getElementById('editProductPrice').value,
    CATEGORY: document.getElementById('editProductCategory').value,
    ORIGIN: document.getElementById('editProductOrigin').value,
    BATCH: document.getElementById('editProductBatch').value,
    VALIDITY: document.getElementById('editProductValidity').value,
    DATE: arrayProducts[INDEX].DATE
  };
  localStorage.setItem("products", JSON.stringify(arrayProducts));
  updateTable();
  closeModal();
}

function updateTable(){ 
    const TABLE_TBODY = document.querySelector('.tbody')

    TABLE_TBODY.innerHTML = ""

    const PRODUCTS_IN_STORAGE = JSON.parse(localStorage.getItem("products")) || []
    const arrayProducts = PRODUCTS_IN_STORAGE

    arrayProducts.forEach((product, index) => {
        const ROW = `
                    <tr>
                        <th>${index + 1}</th>
                        <th>${product.NAME}</th>
                        <th>${product.QUANTITY}</th>
                        <th>R$ ${product.PRICE}</th>
                        <th>${translateCategory(product.CATEGORY)}</th>
                        <th>${translateOrigin(product.ORIGIN)}</th>
                        <th>${product.BATCH}</th>
                        <th>${product.VALIDITY}</th>
                        <th>${product.DATE}</th>
                        <th>
                            <button class="button-cell-edit" onclick="editProduct(${index})"><i class="fa fa-pencil" aria-hidden="true"></i></button>
                            <button class="button-cell-delete" onclick="deleteSingleProduct(${index})"><i class="fa fa-trash"></i></button>
                        </th>
                    </tr>
        `
        TABLE_TBODY.innerHTML += ROW
    })
}


function getCurrentDate(){
    const NOW = new Date()
    return NOW.toLocaleDateString('pt-BR')
}

function translateCategory(category) {
    switch (category) {
        case 'drink': return 'Bebida';
        case 'food': return 'Alimento';
        case 'hygiene': return 'Higiene';
        default: return category
    }
}

function translateOrigin(origin) {
    switch (origin) {
        case 'imported': return 'Importado';
        case 'national': return 'Nacional';
        default: return origin
    }
}

function clearFormFields() {
    document.getElementById("productName").value = "";
    document.getElementById("productQuantity").value = "";
    document.getElementById("productPrice").value = "";
    document.getElementById("productCategory").value = "";
    document.getElementById("productOrigin").value = "";
    document.getElementById("productBatch").value = "";
    document.getElementById("productValidity").value = "";
}

function closeModal() {
  document.getElementById('editModal').style.display = 'none';
}