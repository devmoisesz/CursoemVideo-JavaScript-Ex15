function verificar(){
    var data = new Date()
    var ano = data.getFullYear()
    var fano = document.getElementById('txtano')
    var res = document.getElementById('res')
    if (fano.value.length == 0 || fano.value > ano){
        window.alert('[ERRO] Verifique os dados e tente novamente!')
    } else {
        var fsex = document.getElementsByName('radsex')
        var idade = ano - Number(fano.value)
        var gênero = ''
        var img = document.createElement('img')
        img.setAttribute('id', 'foto')
        if(fsex[0].checked){
            gênero = 'Homem'
            if (idade >= 0 && idade < 11){
                //Criança M
                img.setAttribute('src', 'bebe-masc.png')
            } else if (idade <= 19){
                //Jovem M
                img.setAttribute('src', 'jovem-masc.png')
            } else if(idade < 50){
                //Adulto M
                img.setAttribute('src', 'adulto-masc.png')
            } else{
                //idoso M
                img.setAttribute('src', 'idoso-masc.png')
            }
        } else {
            gênero = 'Mulher'
            if (idade >= 0 && idade < 11){
                //criança F
                img.setAttribute('src', 'bebe-fem.png')
            } else if (idade <= 19){
                //jovem F
                img.setAttribute('src', 'jovem-fem.png')
            } else if(idade < 50){
                //Adulto F
                img.setAttribute('src', 'adulto-fem.png')
            } else{
                //idoso F
                img.setAttribute('src', 'idosa-fem.png')
            }
        }
        res.style.textAlign = 'center'
        res.innerHTML = `Detectamos ${gênero} com ${idade} anos.       `
        res.appendChild(img)
    }
}