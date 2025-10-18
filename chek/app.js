let t1 =document.querySelector(".t1")
let t2 =document.querySelector(".t2")
let t3 =document.querySelector(".t3")
let t4 =document.querySelector(".t4")
let t5 =document.querySelector(".t5")
let t6 =document.querySelector(".t6")


let bt =document.querySelector(".bt")



bt.onclick =function () {
    let ok = document.querySelector(".ok")
    ok.style.width = '200px'
    ok.style.height = '250px'
    ok.style.position = 'absolute'
    ok.style.top = '150px'
    ok.style.left = '130px'
    ok.style.margin = "20px auto";
    ok.style.padding = "20px";
    ok.style.fontSize = '20px'
    ok.innerHTML = `
    Ism: ${t1.value} <br>
    Familya: ${t2.value} <br>
    Email: ${t3.value} <br>
    Kun: ${t4.value} <br>
    Hozirgi vaqt: ${t5.value} <br>
    Kod: ${t6.value} <br>
    <button class="bt1">
    <a href="#" class="bt2">Tastiqlash</a>
    </button>
    `
    
}