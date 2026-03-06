let compliment= [
    "Ты самая добрая!",
    "Ты невероятная!",
    "Ты вдохновляешь!",
    "Ты делаешь этот мир лучше!"
];
function generate(){
    let name = document.getElementById("name").value;
    let role = document.getElementById("role").value;
    let randomText = compliment[Math.floor(Math.random()  * compliment.length)];
    let message =`С 8 марта, ${role} ${name}! ${randomText}`;
    console.log(compliment)
    document.getElementById("output").innerText = message;
    createConfetti();
}
function createConfetti(){
    for(let i=0;i<30; i++){
        let conf=document.createElement("div");
        conf.className="confeti";
        conf.style.left = Math.random() * window.innerWidth+ "px";
        conf.style.animationDuration=(Math.random() * 3 + 2) + "s"
        document.body.appendChild(conf);
    }
}