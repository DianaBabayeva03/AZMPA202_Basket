const container = document.querySelector(".container");
const basketAPI = "https://664b0dc2a300e8795d44055f.mockapi.io/basket";

async function getAllBasketData() {
  const response = await axios.get(basketAPI);
  const data = await response.data;
  data.forEach((element) => {
    const basketCard = document.createElement("div");
    basketCard.className = "basketCard";
    basketCard.innerHTML = `
            <img src="${element.image}" alt="photo">
            <h4>${element.title}</h4>
            <p>${element.price}</p>
            <button onclick="deleteData(${element.id})">Sebetden sil</button>
        `;
    container.appendChild(basketCard);
  });
}

window.onload = () => getAllBasketData();

async function deleteData(id) {
  try {
    await axios.delete(`${basketAPI}/${id}`);
    console.log("silindi");
    container.innerHTML = "";
    getAllBasketData();
  } catch (error) {
    console.log(error);
  }
}
