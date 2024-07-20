if(navigator.geolocation){
    navigator.geolocation.getCurrentPosition(
        (position) => { // success 
            console.log(position)
        },
        (error) => console.error( //error 
            ` %cError getting location: ${error.message}` ,
            "color: red"
        )    
    )
} else {
    console.error(
        "%cGeolocation is not supported by this browser.",
        "color: red"
    )
}