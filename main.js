// let karta = document.querySelector('.karta')
// const url = "https://69416911686bc3ca8166e0c2.mockapi.io/userInfo"
// async function getProducts() {
//     let response = await fetch(url)
//     let  products = await response.json()

//     karta.innerHTML = ""
//     products.forEach((product) => {
//         let items = document.createElement("div")
//         items.className = "box"
//         items.innerHTML = `
//         <img src="${product.image}" alt="${product.title}">
//         <h2>${product.name}</h2>
//         <p>${product.brand}</p>
//         <p>${product.category}</p>
//         <p>${product.newPrice} скидочная цена </p>
//         <p class="oldPrice">${product.oldPrice} старая цена</p>
//         <p>${product.rating}⭐</p>
//         <p>${product.stock} отзывов</p>
//         <button class="btnDel">В корзину</button>
//         `   з щукщз2зщьш шщ
//         let deleteBTN = items.querySelector(".btnDel")
//         deleteBTN.innerHTML = "delete"
//         deleteBTN.onclick = () =>{
//             deleteProduct(product.id)
//         }
//         karta.appendChild(items)
//     })
// }
// getProducts()
// async function deleteProduct(id) {
//     try{
//         let respons = await fetch(`${url}/${id}`,{method:"DELETE"})
//         getProducts()
//     }catch(error){
//         console.error(error)
//     }
// }



const url = "https://69416911686bc3ca8166e0c2.mockapi.io/userInfo";
let allProducts = document.querySelector(".allProducts");

async function getProducts() {
  try {
    const respons = await fetch(url);
    const data = await respons.json();
    showProducts(data);
  } catch (error) {
    console.error(error);
  }
}
getProducts();

function showProducts(products) {
  allProducts.innerHTML = "";
  products.forEach((product) => {
    let div = document.createElement("div");
    div.className = "div";
    div.innerHTML = `
      <p class="icon ${product.isLiked == true ? "liked" : "noLiked"}"></p>
      <img src="${product.image}">
      <h1>${product.name}</h1>
      <button class="btnDel">Delete</button>`;
    let deleteBTN = div.querySelector(".btnDel");
    deleteBTN.onclick = () => {
      deleteProduct(product.id);
    };
    allProducts.appendChild(div);
  });
}

async function deleteProduct(id) {
  try {
    let respons = await fetch(`${url}/${id}`, { method: "DELETE" }); // Delete
    getProducts();
  } catch (error) {
    console.error(error);
  }
}


let form = document.querySelector("#form")
form.onsubmit = (e)=>{
  e.preventDefault()
  let newProduct = {
    fullName: e.target["productName"].value
  }
  addProduct(newProduct)
}

// async function addProduct(product) {
//   try {
    
//     let respons = await fetch( url, {
//       method: "POST",
//       // headers: "Content-type: application/json",
//       body: JSON.stringify(product)
//     } )
//     getProducts()

//   } catch (error) {
//     console.error(error)
//   }
// }


async function addProduct(product) {
  try {
    await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(product)
    });

    await getProducts();
  } catch (error) {
    console.error(error);
  }
}