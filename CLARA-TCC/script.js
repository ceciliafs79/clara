function abrirCamera(){

document.getElementById("camera").style.display="block";

Quagga.init({
inputStream:{
name:"Live",
type:"LiveStream",
target:document.querySelector('#camera'),
constraints:{
facingMode:"environment"
}
},
decoder:{
readers:["code_128_reader"]
}

},function(err){

if(err){
console.log(err);
return
}
console.log("initialization finished.ready to start");
Quagga.start();

});

Quagga.onDetected(function(data){
    console.log(data)

}