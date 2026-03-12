let list = document.querySelectorAll('.item') /* traz para mim todas as divs com itens*/
let next = document.getElementById('next')
let prev = document.getElementById('prev')
let btnHome = document.getElementById('inicio')
let btnSobre = document.getElementById('sobre')
let cardModal = document.getElementById('cardModal')
let sobreModal = document.getElementById('sobreModal')
let closeCard = document.getElementById('closeCard')
let closeSobre = document.getElementById('closeSobre')
let modalOverlay = document.querySelectorAll('.modal-overlay')
let btnContato = document.getElementById('contato')

//0,1,2
//
let count = list.length // 3 , pois tem 3 elementos só 
let active = 0

next.onclick = () =>{
    let activeOld = document.querySelector('.active')   //fazendo a retirada de qual ta ativa
    activeOld.classList.remove('active')

    active = active  >= count - 1 ? 0 : active + 1
    list[active].classList.add('active')     //ativando a segunda div 

}


contato.onclick = () => {
   console.log("Redirecionando...")
   window.location.href = "https://github.com/ljborgess"
}

prev.onclick = () => { 
    let activeOld = document.querySelector('.active')   //fazendo a retirada de qual ta ativa
    activeOld.classList.remove('active')
    active = active  <= 0 ? count -1 : active - 1
    list[active].classList.add('active')

}

btnHome.onclick = () => {
    cardModal.classList.remove('hidden')
}

btnSobre.onclick = () => {
    sobreModal.classList.remove('hidden')
}

closeCard.onclick = () => {
    cardModal.classList.add('hidden')
}

closeSobre.onclick = () => {
    sobreModal.classList.add('hidden')
}

modalOverlay.forEach(overlay => {
    overlay.onclick = () => {
        cardModal.classList.add('hidden')
        sobreModal.classList.add('hidden')
    }
})