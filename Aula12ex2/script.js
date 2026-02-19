function carregar() {

    var msg = document.getElementById('msg')
    var date = new Date()
    var hora = date.getHours()
    msg.innerHTML = `Agora são ${hora} horas.`
    if (hora >= 0 && hora < 12) {
        alert('Bom dia!')
        document.body.style.background = '#e2cd9f'
    } else if (hora >= 12 && hora < 18) {
        alert('Boa tarde!')
        document.body.style.background = '#b9846f'
    }   else {
        alert('Boa noite!')
        document.body.style.background = '#515154'
    }           
}

