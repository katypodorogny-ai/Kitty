let url="https://raw.githubusercontent.com/katypodorogny-ai/Kitty/main/db.json"
fetch(url)
    .then(async function(res){
        let data=await res.json()
        console.log(data)
    })