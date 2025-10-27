var allImages = Array.from(document.querySelectorAll("img"));
var bigLayer = document.querySelector(".bigLayer");
var smallLayerImage = document.querySelector(".smallLayerImage");

for (let i = 0; i < allImages.length; i++){
    allImages[i].addEventListener("click", function (e) {
        bigLayer.classList.remove("d-none");
        console.log(e.target.getAttribute("src"));
        smallLayerImage.style.cssText=`background-image:url(${e.target.getAttribute("src")}) `
    })
}
