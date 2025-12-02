let shwbtn1 = document.getElementById("apprentise-button3")
shwbtn1.addEventListener("click",function(){
    alert("Button Not Ready For Action Yet");
})
let shwbtn2 = document.getElementById("apprentise-button4")
shwbtn2.addEventListener("click",function(){
    alert("Button Not Ready For Action Yet");
})
let shwbtn3 = document.getElementById("apprentise-button6")
shwbtn3.addEventListener("click",function(){
    alert("Button Not Ready For Action Yet");
})

let sidebar = document.getElementById("sidebar");
let showbar = document.getElementById("showBar");
let hidebar = document.getElementById("closeBar");

showbar.addEventListener("click", function(){
    sidebar.style.display='flex';
})
hidebar.addEventListener("click", function(){
    sidebar.style.display='none';
})
let driverReview = document.getElementById("driver-review")
let hideDriver = document.getElementById("hide-driver")
let ekeneButton = document.getElementById("ekene-1")
let cleanerReview = document.getElementById("cleaner-review")
let hideCleaner = document.getElementById("hide-cleaner")
let chineduButton = document.getElementById("chinedu-1")
let electricianReview = document.getElementById("electrician-review")
let hideElectrician = document.getElementById("hide-electrician")
let chibikeButton = document.getElementById("chibuike-1")
let isButton = false;
// Add animation when "View Reviews" is visible
function updateReviewAnimation() {
    if (!isButton) {
        // When the text is "View Reviews"
        ekeneButton.classList.add("review-animate");

    } else {
        // When showing reviews (text becomes Hide Reviews)
        // Remove animation
        ekeneButton.classList.add("review-animate");
    }
}
ekeneButton.classList.add("review-animate"); //Automatic Animation
function electrician(){

}
// Function For Driver Review Animation
function driver(){
    if(!isButton){
        driverReview.classList.add("driver-review-animate");
        isButton=false;
    } else{
        hideDriver.classList.add("driver-review-anime");
        isButton=true;
    }
}

driver();

ekeneButton.addEventListener("click", function(){
    if(!isButton){
        hideDriver.style.display='none'
        driverReview.style.display='flex'
        ekeneButton.textContent='Hide Reviews'
        isButton=true;
    }else{
        hideDriver.style.display='block'
        driverReview.style.display='none'
        ekeneButton.textContent='Check Reviews'
        isButton=false;
    }
    updateReviewAnimation();
    driver()
})
// Cleaner Buttton Animate
function chinedbtn(){
    if(!isButton){
        chineduButton.classList.add("review-animate")
    }else{
        chineduButton.classList.add("review-animate")
    }
}
chineduButton.classList.add("review-animate")
// Check REVIEWS Butoon
chineduButton.addEventListener("click", function(){
    if(!isButton){
        hideCleaner.style.display='none';
        cleanerReview.style.display='block';
        chineduButton.textContent='Hide Review';
        isButton=true;
    }else{
        hideCleaner.style.display='block'
        cleanerReview.style.display='none'
        chineduButton.textContent='Check Review'
        isButton=false;
    }
    chinedbtn();
    cleaner();
})
function cleaner(){
    if(!isButton){
        cleanerReview.classList.add("driver-review-animate");
        isButton=false;
    }else{
        hideCleaner.classList.add("driver-review-anime");
        isButton=true;
    }
}
cleaner();
chinedbtn();
function chibuikeBtn(){
    if(!isButton){
        chibikeButton.classList.add("review-animate");
    }else{
        chibikeButton.classList.add("review-animate");
    }
}
chibuikeBtn();
chibikeButton.addEventListener("click", function(){
    if(!isButton){
        hideElectrician.style.display='none';
        electricianReview.style.display='block';
        chibikeButton.textContent='Hide Review';
        electricianReview.classList.add("driver-review-animate");
        isButton=true;
    }else{
        hideElectrician.style.display='block';
        electricianReview.style.display='none';
        chibikeButton.textContent='Check Review';
        hideElectrician.classList.add("driver-review-anime");
        isButton=false;
    }
    chibuikeBtn();
})


// -------------------- IMAGE MODAL --------------------

const modal = document.getElementById("imgModal");
const modalImg = document.getElementById("modalImg");
const closeModal = document.getElementById("closeModal");

// SELECT ALL PROFILE IMAGES
const images = document.querySelectorAll(".hero-driver-image img");

// OPEN MODAL ON IMAGE CLICK
images.forEach(img => {
    img.addEventListener("click", () => {
        modal.style.display = "block";
        modalImg.src = img.src;
    });
});

// CLOSE WHEN X IS CLICKED
closeModal.addEventListener("click", () => {
    modal.style.display = "none";
});

// CLOSE WHEN BACKGROUND IS CLICKED
modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});


