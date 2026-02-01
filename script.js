function ask() {
    document.getElementById("question").style.display = "flex";
    document.getElementById("intro").style.display = "none";
    document.getElementById("yeth").style.display = "inline-block";
    document.getElementById("naur").style.display = "inline-block";
}

function yay() {
    document.getElementById("happyCat").style.display = "block";
    document.getElementById("askImg").style.display = "none";
    document.getElementById("yeth").style.display = "none";
    document.getElementById("naur").style.display = "none";
    document.getElementById("happy").style.display = "block";
}

function sad() {
    document.getElementById("askImg").style.display = "none";
    document.getElementById("yeth").style.display = "none";
    document.getElementById("naur").style.display = "none";
    document.getElementById("sadd").style.display = "block";
    document.getElementById("cryingChopper").style.display = "block";
    document.body.style.backgroundColor = "#F0F8FF"
}