let input = document.getElementById("numOfwords");
let container = document.querySelector(".container");



let generateWord = (n)=>{
    let letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    let text = "";
    for (let i=0; i<n; ++i){
         let random = (Math.random()* (letters.length - 1).toFixed(0));

        text += letters[random];
    }

    return text;

console.log(generateWord(10));
};


let numOfword;

let generatePara = () => {
numOfwords = (input.value);

let para = document.createElement("p");

let data = ""

for(i=0; i< numOfword; ++i){
    let randomNumber = (Math.random() * 15).toFixed(0);
   data+= generateWord(randomNumber);
   data+= " "; 
};

para.innerText = data;

para.setAttribute ("class", "paras");

container.append(para);
};

















 










       









