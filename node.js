// h1 tag creating
let heading=document.createElement("h1");
heading.textContent="Click to Glow!";
heading.classList="heading"
document.body.appendChild(heading);

let div1=document.createElement("div")
div1.classList="div1"

//create image
let photo=document.createElement("img")
photo.src="https://www.w3schools.com/js/pic_bulboff.gif";
photo.id="photo"
div1.appendChild(photo)


//on button
let on_btn=document.createElement("button")
on_btn.textContent="TURN ON"
on_btn.onclick=function() {
    current_image=document.getElementById("photo")
    current_image.src="https://www.w3schools.com/js/pic_bulbon.gif";
    
}
on_btn.classList="on_btn"
div1.appendChild(on_btn)





// off-button
let off_btn=document.createElement("button")
off_btn.textContent="TURN OFF"
off_btn.onclick=function () {
    curr_elem=document.getElementById("photo")
    curr_elem.src="https://www.w3schools.com/js/pic_bulboff.gif";
    
}
off_btn.classList="off_btn"
div1.appendChild(off_btn)



document.body.appendChild(div1)





