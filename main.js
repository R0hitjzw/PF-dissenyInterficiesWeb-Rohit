document.addEventListener('DOMContentLoaded', function () {

  const revealEls = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  revealEls.forEach(el => observer.observe(el));


  /* ── Formulari + SweetAlert2 ── */
  document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const nom      = document.getElementById('nom').value.trim();
    const email    = document.getElementById('email').value.trim();
    const assumpte = document.getElementById('assumpte').value.trim();
    const missatge = document.getElementById('missatge').value.trim();

    /* Validació: camps buits */
    if (!nom || !email || !assumpte || !missatge) {
      Swal.fire({
        icon: 'warning',
        title: '¡Ei! Falten camps 👀',
        text: 'Si us plau, omple tots els camps del formulari.',
        background: '#fffaf4',
        color: '#1a1a2e',
        confirmButtonColor: '#ff6eb4',
        confirmButtonText: '<span style="font-family:Nunito,sans-serif;font-weight:900">D\'acord!</span>',
        iconColor: '#ff8c42',
        customClass: { popup: 'swal-rounded' }
      });
      return;
    }

    /* Validació: format d'email */
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Swal.fire({
        icon: 'error',
        title: 'Correu no vàlid ✉️',
        text: 'Introdueix una adreça de correu electrònic correcta.',
        background: '#fffaf4',
        color: '#1a1a2e',
        confirmButtonColor: '#ff6eb4',
        confirmButtonText: '<span style="font-family:Nunito,sans-serif;font-weight:900">Corregir</span>',
        iconColor: '#ff6eb4'
      });
      return;
    }

    /* Enviament simulat: alerta d'èxit */
    Swal.fire({
      icon: 'success',
      title: 'Missatge enviat! 🚀',
      html: `Gràcies, <strong>${nom}</strong>!<br>T'escriuré aviat a <em>${email}</em> 🎉`,
      background: '#fffaf4',
      color: '#1a1a2e',
      confirmButtonColor: '#ff6eb4',
      confirmButtonText: '<span style="font-family:Nunito,sans-serif;font-weight:900">Genial! 🎊</span>',
      iconColor: '#4ddb8a',
      timer: 5000,
      timerProgressBar: true
    });

    this.reset();
  });

}); 


/* ── Controls d'àudio (scope global per als onclick="" de l'HTML) ── */

function getAudio(btn) {
  return btn.closest('.audio-card').querySelector('audio');
}

function playAudio(btn)  { getAudio(btn).play(); }
function pauseAudio(btn) { getAudio(btn).pause(); }

function volumeUp(btn) {
  const audio = getAudio(btn);
  audio.volume = Math.min(1, parseFloat((audio.volume + 0.1).toFixed(1)));
}
function volumeDown(btn) {
  const audio = getAudio(btn);
  audio.volume = Math.max(0, parseFloat((audio.volume - 0.1).toFixed(1)));
}

function speedUp(btn) {
  const audio = getAudio(btn);
  audio.playbackRate = Math.min(3, parseFloat((audio.playbackRate + 0.25).toFixed(2)));
}
function speedDown(btn) {
  const audio = getAudio(btn);
  audio.playbackRate = Math.max(0.25, parseFloat((audio.playbackRate - 0.25).toFixed(2)));
}

function muteToggle(btn) {
  const audio = getAudio(btn);
  audio.muted = !audio.muted;
  btn.textContent = audio.muted ? '🔇 Unmute' : '🔊 Mute';
}
