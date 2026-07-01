function showMessage(){

alert("Thank you! We will contact you shortly.");

}

fetch("/api/status")
.then(res=>res.json())
.then(data=>{

document.getElementById("status").innerHTML=data.message;

});