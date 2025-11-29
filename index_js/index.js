let array=[];
let showdata= document.getElementById("data")
function add(){
    let input=document.getElementById("text").value
array.push(input);
console.log(array);
let result= array.map((x)=>{
    showdata.innerHTML=input;
})
}