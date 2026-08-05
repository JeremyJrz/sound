<?php include 'header.php'; ?>

<main class="page-projet">

    <video autoplay muted loop playsinline id="bg-video">
        <source src="Asset/Movie/je_saute.mp4" type="video/mp4">
    </video>

    <section class="music-box">
        <h2>Titre musique / projet</h2>

        <audio id="music" loop>
            <source src="Asset/Musique/test_musique_1_for_2.wav" type="audio/wav">
        </audio>

        <button class="btn_music" onclick="toggleMusic()">
            Play / Stop
        </button>

        <input
        type="range"
        id="volume"
        min="0"
        max="100"
        value="50"
        oninput="changerVolume(this.value)">
        
        <span id="volumeText">50%</span>
    </section>

    <section class="viewer">

       <button onclick="precedentModele()">◀</button>

        <model-viewer
            id="viewer"
            src="Asset/Model/GuitareV6.glb"
            auto-rotate interaction-prompt="none"
            rotation-per-second="40deg" 
            camera-controls 
            camera-orbit="0deg 75deg 15m">
            
        </model-viewer>

        <button onclick="suivantModele()">▶</button>


    </section>

</main>

<script>
const music = document.getElementById("music");

function toggleMusic() {
    if (music.paused) {
        music.play();
    } else {
        music.pause();
    }
}



const modeles = [
    "Asset/Model/Perso_AitkenV3.glb",
    "Asset/Model/GuitareV6.glb"
];

let index = 0;

function suivantModele() {
    index = (index + 1) % modeles.length;
    document.getElementById("viewer").src = modeles[index];
}

function precedentModele() {
    index = (index - 1 + modeles.length) % modeles.length;
    document.getElementById("viewer").src = modeles[index];
}


music.volume = 0.5;

function changerVolume(valeur) {
    music.volume = valeur / 100;
    document.getElementById("volumeText").textContent = valeur + "%";
}
</script>

<?php include 'footer.php'; ?>