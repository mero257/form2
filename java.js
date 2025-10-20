const tp =document.getElementById("top");
let down = document.getElementById("down");
const btn_down = document.getElementById("btn_down");
const d = document.getElementById("d");
d.addEventListener('click', function(){
    if(btn_down.innerText.trim() === "Log") {
        btn_down.textContent = "Login";
        d.style.fontSize="xx-large";
        down.style.transform = "translateY(-320px)";
        tp.style.fontSize="small";
    }
}
);
tp.addEventListener('click', function() {
    
    if(btn_down.innerText.trim() === "Login") {
        btn_down.textContent = "Log";
        d.style.fontSize="medium";
        down.style.transform = "translateY(2px)";
        tp.style.fontSize="xx-large";
    }
});

