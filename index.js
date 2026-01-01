const fs=require("fs")

fs.readFile('./data.json','utf8',(err,data)=>{
    if(err){
        console.log(err)
    }
    else{
        console.log(data);
        
    }

    fs.writeFile('result.txt',data,(err)=>{
    if(err){
        console.log(err);
        
    }
    else{
        console.log(data);
        
    }
})


})





