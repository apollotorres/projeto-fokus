const html = document.querySelector('html');
const focoBt = document.querySelector('.app__card-button--foco');
const curtoBt = document.querySelector('.app__card-button--curto');
const longoBt = document.querySelector('.app__card-button--longo');
const banner = document.querySelector(".app__image");
const title = document.querySelector('.app__title');
const botoes = document.querySelectorAll('.app__card-button');
const musicafoco = document.getElementById('alternar-musica');
const startBt = document.querySelector('#start-pause')
const musica = new Audio ('/sons/luna-rise-part-one.mp3');
const play = new Audio ('/sons/play.wav');
const pause = new Audio ('/sons/pause.mp3');
const beep = new Audio ('/sons/beep.mp3');
const ioupBt = document.querySelector('#start-pause');
const iconBt = document.querySelector('.app__card-primary-butto-icon');
const tempoNaTela = document.querySelector('.app__card-timer')
let Valortempo = 900;
let intervaloId = null;
musica.loop = true;
// . . . . . . . . //


    
focoBt.addEventListener
    ('click', () => 
    {
    Valortempo = 1500

    alterarContexto('foco')
                focoBt.classList.add('active')
    }) 
curtoBt.addEventListener
    ('click', () => 
    {
    Valortempo = 300
    alterarContexto('descanso-curto','TESTE')
                curtoBt.classList.add('active')

    }) 
longoBt.addEventListener
    ('click', () => 
    {
     Valortempo = 900

    alterarContexto('descanso-longo', 'TESTE2')
                longoBt.classList.add('active')

    }) 
    
startBt.addEventListener
('click', iniciar)


// . . . . . . . . . //
musicafoco.addEventListener
(
    'change',() => 
    {
     if  (musica.paused)
         {musica.play()}
    else {
        musica.pause()
         }
    }
)


// . . . . . . . . . //


function alterarContexto(contexto, titulo) 
{   
    botoes.forEach(function (contexto) {
    contexto.classList.remove('active')})
    
    html.setAttribute('data-contexto', contexto)
    banner.setAttribute('src', `/imagens/${contexto}.png`) 
        timerr()

    switch (contexto) {
        case 'foco':
            title.innerHTML = ` teste sua produtividade,<br>
                <strong class="app__title-strong">mergulhe no que importa.</strong>
            </h1>`

            break;
        case 'descanso-curto':
            title.innerHTML = ` Que tal dar uma respirada?<br>
                <strong class="app__title-strong">Faça uma pausa curta!</strong>
            </h1>`

            break;
            
        case 'descanso-longo':
            title.innerHTML = ` Hora de voltar à superfície,<br>
                <strong class="app__title-strong">Faça uma pausa longa.</strong>
            </h1>`
        default:
            break;
    }
}                          

const contagemRegressiva = () => 
{
    Valortempo -= 1
       

        if (Valortempo <= 0)
       {
        //beep.play()
        zerar()
        alert("cabo")
        return 
       } 
       timerr()

}



//
function iniciar ()  {
    if (intervaloId) {
        pause.play()
        zerar()
        return
    }
    play.play()
    intervaloId = setInterval(contagemRegressiva, 1000 )
        ioupBt.innerHTML = '<strong>Pause<strong>'
        iconBt.setAttribute('src', `/imagens/pause.png` )


}                   //


function zerar () {

    clearInterval(intervaloId)
    intervaloId = null
    ioupBt.innerHTML = '<strong>Play<strong>'
    iconBt.setAttribute('src', `/imagens/play_arrow.png` )

}

function timerr() {
    const tempo = new Date (Valortempo * 1000)
    const tempoFormatado = tempo.toLocaleTimeString('pt-br', {minute: '2-digit', second: '2-digit'})
    tempoNaTela.innerHTML = `${tempoFormatado}`

}