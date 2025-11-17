// select all drum buttons
const buttons = document.querySelectorAll("button");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const cls = btn.classList[0]; // get class name
        let audio;

        if (cls === "crash") {
            audio = new Audio("./Music/crash.mp3");
        } 
        else if (cls === "kick") {
            audio = new Audio("./Music/kick-bass.mp3");
        } 
        else if (cls === "snare") {
            audio = new Audio("./Music/snare.mp3");
        } 
        else if (cls === "tom1") {
            audio = new Audio("./Music/tom-1.mp3");
        } 
        else if (cls === "tom2") {
            audio = new Audio("./Music/tom-2.mp3");
        } 
        else if (cls === "tom3") {
            audio = new Audio("./Music/tom-3.mp3");
        } 
        else if (cls === "tom4") {
            audio = new Audio("./Music/tom-4.mp3");
        }

        audio.play();  // play sound
    });
});
