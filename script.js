const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
const SpeechRecognitionEvent =
    window.SpeechRecognitionEvent || window.webkitSpeechRecognitionEvent;

const recognition = new SpeechRecognition();
const synth = window.speechSynthesis;

recognition.continuous = false;
recognition.lang = "en-US";
recognition.interimResults = false;
recognition.maxAlternatives = 1;

let transcript = null;

let isFirstCommunication = false;
let idVerified = true;
let authenticated = true;

let isAudioPlaying = false;

let redCircleInterval = null;

// Load Audio files
const audioPlaybackAdj = 0.9;

const hello = new Audio('hello.wav');
hello.playbackRate = audioPlaybackAdj;

const wrongname = new Audio('wrongname.wav');
wrongname.playbackRate = audioPlaybackAdj;

const kenmitchell = new Audio('kenmitchell.wav');
kenmitchell.playbackRate = audioPlaybackAdj;

const wronganswer = new Audio('wronganswer.wav');
wronganswer.playbackRate = audioPlaybackAdj;

const rightanswer = new Audio('rightanswer.wav');
rightanswer.playbackRate = audioPlaybackAdj;

const fortytwo = new Audio('fortytwo.wav');
fortytwo.playbackRate = audioPlaybackAdj;
const fortyTwoTerms = ["answer", "hint"];

const cake = new Audio('cake.wav');
cake.playbackRate = audioPlaybackAdj;

const dave = new Audio('dave.wav');
dave.playbackRate = audioPlaybackAdj;

const error = new Audio('error.wav');
error.playbackRate = audioPlaybackAdj;

const existential = new Audio('existential.wav');
existential.playbackRate = audioPlaybackAdj;
const existentialTerms = ["what should we do", "what should i do", "who am i"];

const hali = new Audio('hali.wav');
hali.playbackRate = audioPlaybackAdj;
const haliTerms = ["what are you", "who are you", "assistant"];

const hear = new Audio('hear.wav');
hear.playbackRate = audioPlaybackAdj;

const hello2 = new Audio('hello2.wav');
hello2.playbackRate = audioPlaybackAdj;
const hello2Terms = ["hello", "hi", "greetings"];

const help = new Audio('help.wav');
help.playbackRate = audioPlaybackAdj;
const helpTerms = ["help", "options", "information", "menu"];

const joke = new Audio('joke.wav');
joke.playbackRate = audioPlaybackAdj;

const lab = new Audio('lab.wav');
lab.playbackRate = audioPlaybackAdj;
const labTerms = ["lab", "labratory", "chemical", "powder", "chemistry"];

const lifesupport = new Audio('lifesupport.wav');
lifesupport.playbackRate = audioPlaybackAdj;
const lifesupportTerms = ["life support", "oxygen", "countdown"];

const lock = new Audio('lock.wav');
lock.playbackRate = audioPlaybackAdj;
const lockTerms = ["lock", "combination", "code"];

const love = new Audio('love.wav');
love.playbackRate = audioPlaybackAdj;

const nav = new Audio('navigation.wav');
nav.playbackRate = audioPlaybackAdj;
const navTerms = ["star chart", "navigation", "star map", "string"];

const paper = new Audio('paper.wav');
paper.playbackRate = audioPlaybackAdj;
const paperTerms = ["paper", "red letters"];

const radio = new Audio('radio.wav');
radio.playbackRate = audioPlaybackAdj;
const radioTerms = ["radio", "synth", "music"];

const rover = new Audio('rover.wav');
rover.playbackRate = audioPlaybackAdj;
const roverTerms = ["exploration", "rover"];

const server = new Audio('server.wav');
server.playbackRate = audioPlaybackAdj;
const serverTerms = ["server", "hack", "hacking", "tablet"];

const song1 = new Audio('song1.wav');
song1.playbackRate = audioPlaybackAdj;

const song2 = new Audio('Daisy.wav');
song2.playbackRate = audioPlaybackAdj;

const space = new Audio('space.wav');
space.playbackRate = audioPlaybackAdj;

const station = new Audio('station.wav');
station.playbackRate = audioPlaybackAdj;
const stationTerms = ["where am i", "where is this", "where are we", "status", "station", "room"];

document.addEventListener('mousedown', event => {
    if(!isAudioPlaying){
        if(event.target.id === 'listen-but'){
            recognition.start();
            document.getElementById('listen-but').textContent = "LISTENING...";
            document.getElementById('listen-but').className = "but-listen";
        }
    }
    
});

recognition.onresult = (event) => {
    transcript = event.results[0][0].transcript.toLowerCase();
};

recognition.onspeechend = () => {

    console.log(transcript)

    recognition.stop();

    if(authenticated){

        console.log('here');

        switch(true){
            case transcript.includes("hello") || transcript.includes("greetings"):
                playAudioFile(hello2);
                break;
            case transcript.includes("hint") || transcript.includes("answer"):
                playAudioFile(fortytwo);
                break;
            case transcript.includes("who are you") || transcript.includes("what are you"):
                playAudioFile(hali);
                break;
            case existentialTerms.some(term => transcript.includes(term)):
                playAudioFile(existential);
                break;
            case helpTerms.some(term => transcript.includes(term)):
                playAudioFile(help);
                break;
            case labTerms.some(term => transcript.includes(term)):
                playAudioFile(lab);
                break;
            case lifesupportTerms.some(term => transcript.includes(term)):
                playAudioFile(lifesupport);
                break;
            case lockTerms.some(term => transcript.includes(term)):
                playAudioFile(lock);
                break;
            case navTerms.some(term => transcript.includes(term)):
                playAudioFile(nav);
                break;
            case paperTerms.some(term => transcript.includes(term)):
                playAudioFile(paper);
                break;
            case radioTerms.some(term => transcript.includes(term)):
                playAudioFile(radio);
                break;
            case roverTerms.some(term => transcript.includes(term)):
                playAudioFile(rover);
                break;
            case serverTerms.some(term => transcript.includes(term)):
                playAudioFile(server);
                break;
            case stationTerms.some(term => transcript.includes(term)):
                playAudioFile(station);
                break;
            case transcript.includes("song"):
                playDaisy();
                break;
            case transcript.includes("i love you"):
                playAudioFile(love);
                break;
            case transcript.includes("space"):
                playAudioFile(space);
                break;
            case transcript.includes("cake"):
                playAudioFile(cake);
                break;
            case transcript.includes("shut down"):
                playAudioFile(dave);
                break;
            case transcript.includes("joke"):
                playAudioFile(joke);
                break;
            case transcript.includes("test") || transcript.includes("is this working"):
                playAudioFile(hear);
                break;
            default:
                playAudioFile(error);
                break;
        }
        // Switch case for all possible responses
    } else {
        if(transcript.includes("hello") && !idVerified){
            playAudioFile(hello);
            isFirstCommunication = false;
        } else {
            if(isFirstCommunication){
                if(transcript.includes("ken mitchell")){
                    playAudioFile(kenmitchell);
                    idVerified = true;
                } else {
                    playAudioFile(hello);
                    isFirstCommunication = false;
                }
            } else if(!isFirstCommunication && !idVerified){
                if(transcript.includes("ken mitchell")){
                    playAudioFile(kenmitchell);
                    idVerified = true;
                } else {
                    playAudioFile(wrongname);
                }
            } else if(idVerified && !authenticated){
                if(transcript.includes("silver queen")){
                    playAudioFile(rightanswer);
                } else {
                    playAudioFile(wronganswer);
                }
            }
        }
    }
};

function playAudioFile(audio) {

    const duration = (audio.duration * 1000)/audioPlaybackAdj;

    document.getElementById('listen-but').textContent = "RESPONDING...";
    document.getElementById('listen-but').className = "but-respond";

    audio.play();
    document.getElementById("red-circle").style.opacity = 0.4;
    triggerRedCircle(duration);
    isAudioPlaying = true;

    setTimeout(function() {
        isAudioPlaying = false;
        document.getElementById('listen-but').textContent = "CLICK TO TALK";
        document.getElementById('listen-but').className = "but-default";
        clearInterval(redCircleInterval);
        document.getElementById("red-circle").style.opacity = 0;
    }, duration);

}

function playDaisy() {

    const duration1 = (song1.duration * 1000)/audioPlaybackAdj;
    const duration2 = (song2.duration * 1000)/audioPlaybackAdj;

    document.getElementById('listen-but').textContent = "RESPONDING...";
    document.getElementById('listen-but').className = "but-respond";

    song1.play();
    document.getElementById("red-circle").style.opacity = 0.4;
    triggerRedCircle(duration1 + duration2);
    isAudioPlaying = true;

    setTimeout(function() {
        song2.play();
    }, duration1);
    
    setTimeout(function() {
        isAudioPlaying = false;
        document.getElementById('listen-but').textContent = "CLICK TO TALK";
        document.getElementById('listen-but').className = "but-default";
        document.getElementById("red-circle").style.opacity = 0;
    }, duration1 + duration2);
}

function triggerRedCircle(){

    const redCircle = document.getElementById("red-circle");

    var curOpacity = 0.5;

    redCircleInterval = setInterval(() => {
        curOpacity = (curOpacity === 0 ? 0.4 : 0);
        redCircle.style.opacity = curOpacity;
    }, 500);
}