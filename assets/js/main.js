const container = document.querySelector(".container");
const endpoint = "https://dummyjson.com/products";
const basketAPI = "https://664b0dc2a300e8795d44055f.mockapi.io/basket";

async function getAllData() {
  const response = await axios.get(endpoint);
  const data = response.data.products;
  // console.log(data);
  data.forEach((element) => {
    const productCard = document.createElement("div");
    productCard.className = "productCard";
    productCard.innerHTML = `
            <img src="${element.thumbnail}" alt="photo">
            <h4>${element.title}</h4>
            <p>${element.price}</p>
            <button onclick = "addToBasket(${element.id})">Sebete elave et</button>
        `;
    container.appendChild(productCard);
  });
}

window.onload = () => getAllData();

async function addToBasket(id) {
  try {
    const response = await axios.get(`${endpoint}/${id}`);
    const data = await response.data;
    console.log(data);
    
    await axios.post(basketAPI, {
      image: data.thumbnail,
      price: data.price,
      title: data.title,
    });
    console.log("elave olundu");
  } catch (error) {
    console.log(error);
  }
}