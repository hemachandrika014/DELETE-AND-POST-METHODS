//DELETE ALL

let options={
    "method":"GET"
}

fetch("http://localhost:3000/data",options)
.then(res=>res.json())
.then(res=>
{
    for(let i=0;i<res.length;i++){
        fetch(`http://localhost:3000/data/${res[i].id}`,{
            "method":"DELETE"
        })
        .then(data=>{
            if(data.ok){
                console.log(data.status,data.statusText)
            }
            else{
                ("Data not deleted")
            }
        })
        .catch(res=>console.log(res))
    }
}
)