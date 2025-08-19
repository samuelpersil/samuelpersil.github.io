//Hover items
document.querySelectorAll(".can-hover").forEach(function(point){
    point.style.transition = "1s";
    point.addEventListener("mouseover", function(){
        point.classList.remove("bg-body-secondary");
    });
    point.addEventListener("mouseleave", function(){
        point.classList.add("bg-body-secondary");
    });
});
