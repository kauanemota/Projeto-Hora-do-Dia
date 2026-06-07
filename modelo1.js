function carregar(){
    let msg = window.document.getElementById('msg')
    let img = window.document.getElementById('imagem')
    let data = new Date()
    let hora =  data.getHours()

    msg.innerHTML = `Agora são ${hora} horas.`

    if(hora >= 0 && hora < 12){
        //BOM DIA
        img.src = 'assets/fotomanha.png'
        document.body.style.background = '#e2cea4'
    }else if (hora >= 12 && hora <= 18){
        //BOA TARDE
        img.src = 'assets/fototarde.png'
        document.body.style.background = '#e3894b'
    }else{
        //BOA NOITE
        img.src = 'assets/fotonoite.png'
        document.body.style.background = '#374956'
    }

}

/*Se a imagem estiver dentro de uma pasta você tem que
    colocar o nome certinho do arquivo que esta mais o nome da foto
    e também eu tinha colocado res.style.textAlign = 'center'
    porém quando eu uso questão de estilo no JS o código fica confuso
    fica mais dificil de entender e você mistura lógica com visual
*/