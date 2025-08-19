//Change colors in Hello, world!

let firstcolor = 10;
let actual_color = firstcolor;
let letters = document.querySelector("#hello-sentence").innerHTML.split("");

function change_color() {
    let html = "";
    letters.forEach(function(letter, index){
        if(actual_color >= 16777215){ 
            actual_color -= 16777215; 
            firstcolor = actual_color;
        }
        
        if(index === 0){
            actual_color = firstcolor + 10;
            firstcolor = actual_color;
        }

        let hexColor = `${actual_color.toString(16).padStart(6, '0')}`;
        
        html += `<span style="color: #${hexColor}">${letter}</span>`;
        actual_color += 10 + Math.pow(2, 19) + Math.pow(2, 8); 
    });

    document.querySelector("#hello-sentence").innerHTML = html;
}

setInterval(change_color, 50);
