let url="https://raw.githubusercontent.com/katypodorogny-ai/Kitty/def/db.json"
let div=document.getElementById("cat")
let kor=document.getElementById("cartItems")

let spisok=[]
fetch(url, )
    .then(async function (w) {
        let t = await w.json()
        console.log(t)
        draw(t)

    })
    .catch(function (error){
        console.log(error)
    })

function draw(t) {
    t.forEach(function (tupe){

        div.innerHTML += `
        <div id="card">
        <p id="name">${tupe.name}</p>
        <p id="id">${tupe.id}</p>
        <p id="surname">${tupe.surname}</p>
        <img id="photo" src="${tupe.photo_url}">
        <p id="balance">${tupe.balance}</p>
        <BUTTON class="button" onclick="Buy(this)">Купить</BUTTON>
     </div>`

    })




}
function Buy(byt){
    let parent = $(byt).closest("#card");
    let name = parent.find("#name").text();
    let balance = Number(parent.find("#balance").text());
    let clik = spisok.find(item => item.name === name);

    if (clik) {
        clik.quantity++;
    }
    else {
        spisok.push({
            name: name,
            balance: balance,
            quantity: 1
        });
    }
    cartItems.innerHTML = "";
    spisok.forEach(function (tupe){

        kor.innerHTML += `
        <div id="tovar">
        <p id="name">${tupe.name}:</p>
        <p id="balance">${tupe.balance}</p>
        <p id="quantity">${tupe.quantity}</p>
     </div>`

    })
    let vel=0;
    spisok.forEach(function (tupe){
    vel+=tupe.balance*tupe.quantity
    })
    $('#cartTotal').text(vel)
}

function Kor(){
cartPopup.hidden = !cartPopup.hidden;
}
function BuyAll(){
spisok=[]
cartItems.innerHTML = "";
$('#cartTotal').text(0)}
