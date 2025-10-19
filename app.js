function FahrenheitToCelsius(degree){
    return (degree - 32)/1.8;
}
document.getElementById("farenheitValue").onchange = function(){
    // console.log(document.getElementById("farenheitValue").value)
    let celciusDegree = document.getElementById("farenheitValue").value;
    document.getElementById("celciusValue").value = Math.round(FahrenheitToCelsius(celciusDegree));  
}

function CelsiusToFahrenheit(degree){
    return (degree * 1.8) + 32;
}

document.getElementById("celciusValue").onchange = function(){
    let farenheitDegree = document.getElementById("celciusValue").value;
    document.getElementById("farenheitValue").value = Math.round(CelsiusToFahrenheit(farenheitDegree));
}