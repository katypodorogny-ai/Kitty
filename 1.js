let url="https://raw.githubusercontent.com/katypodorogny-ai/Kitty/def/db.json"
let div=document.getElementById("cat")
let kor=document.getElementById("kor")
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
        <BUTTON class="button" onclick="Buy()">Купить</BUTTON>
     </div>`

    })




}
function Buy(){
    let parent = this.closest("#card");
    let name = parent.find("#name");
    let balance = parent.find(".balance");
    
}