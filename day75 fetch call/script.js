let container=document.getElementById("container")
async function getdata()
{   
    let data=await fetch("https://fakestoreapi.com/products")
    let actualData= await data.json()
    // console.log(data)
    console.log(actualData)

    // actualData.forEach(appendData)
    appendData(actualData)
}

getdata()

function appendData(arr)
{
     arr.forEach(function(el,i,arr){
        
    let card=document.createElement("div")
    card.setAttribute("class","card")

    
    let id = document.createElement("h3")
    id.innerText=el.id

    let img=document.createElement("img")
    img.src=el.image
    

    let title=document.createElement("h3")
    title.innerText=el.title

    let price=document.createElement("h1")
    price.innerText=el.price

    let rating=document.createElement("h6")
    rating.innerText=el.rating

    
    
    let description=document.createElement("h3")
    description.innertext=el.description

    card.append(img,id,title,price,description,rating)
    container.append(card)
    })
}


