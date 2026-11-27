const donator = document.getElementById("beggarnator");

donator.addEventListener("click", function(event) {
  event.preventDefault()
  window.open("https://www.monsterenergy.com/en-us/energy-drinks/", "_blank");
});



donator.addEventListener("mouseenter", function(event) {
  donator.innerHTML = "buy me an energy drink";
});

donator.addEventListener("mouseleave", function(event) {
  donator.innerHTML = "buy us a coffee";
});

//ANYTHING but fixing the ghost caret smh smh 
