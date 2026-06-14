const text = document.getElementById('text')
const count = document.getElementById('count')

text.addEventListener('input', () =>{
    const amount = text.value;
    const total = amount.length
    count.textContent = total;


    if(total >= 250){
        text.classList.add('red-border')

    }else{
        text.classList.remove('red-border')
    }
})