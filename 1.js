let url="https://raw.githubusercontent.com/katypodorogny-ai/Kitty/main/db.json"
let div=document.getElementById("cat")
fetch(url)
    .then(async function(res){
        let data=await res.json()
        console.log(data)
    })
fetch(url)
    .then(async function (w) {
        let t = await w.json()
        console.log(t)
        draw(t)

    })
    .catch(function (error){
        console.log(error)
    })

function draw(t) {
    div.innerHTML += `
    <div id="card">
        <p id="name">${t.name}</p>
        <p id="surname">${t['surname']}</p>
        <img id="photo" src="${t['photo_url']}">
    
     </div>
`


}