let data=[
    {
        "id":"1",
        "name":"Hema",
    },
    {
        "id":"2",
        "name":"Ram",
    },
    {
        "id":"3",
        "name":"Uday",
    },
    {
        "id":"4",
        "name":"Adithya",
    }
]

let options={
    "method":"POST",
    "headers":{
        "Content-Type":"application/json"
    }
}
for(let i=0;i<data.length;i++){
    let obj=data[i]
    options.body=JSON.stringify(obj)
    fetch("http://localhost:3000/data",options)
    .then(res=>{
        if(res.ok){
            console.log(res.status,res.statusText)
        }
        else{
            console.log("data is not posted")
        }
    })
    .catch(data=>console.log(data))
}
