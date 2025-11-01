let photos = document.querySelectorAll(".pic");
let videoContainer = document.getElementById("videoContainer");
let video = document.getElementById("video");
let photosDiv = document.getElementById("photos");

photos.forEach(photo => {
    photo.addEventListener("click", () => {
        photosDiv.style.display = "none";   // hide photos
        videoContainer.style.display = "block"; 
        video.play(); // play the video
    });
});
