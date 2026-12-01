
/* Photos used in the portfolio */
const photos = [
    "file_00000000c84071fd8e461d698c8766bc.png",
    "JAST.jpeg"
];

/* Starting photo */
let currentPhoto = 0;

/* Display a selected photo */
function showPhoto(index) {
    const image = document.getElementById("myImage");

    currentPhoto = (index + photos.length) % photos.length;

    image.src = photos[currentPhoto];
}

/* Move to the next photo */
function nextPhoto() {
    showPhoto(currentPhoto + 1);
}

/* Move to the previous photo */
function previousPhoto() {
    showPhoto(currentPhoto - 1);
}

/* Load the first photo when the page opens */
document.addEventListener("DOMContentLoaded", function () {
    showPhoto(0);
});
