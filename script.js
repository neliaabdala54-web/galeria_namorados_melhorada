/* =========================================================
  CONFIGURAÇÃO DE MÚSICA
  Troca estes valores para cada novo site/cliente.
  ========================================================= */
const YOUTUBE_VIDEO_ID = '1JltlSJH5bY';
const MUSIC_TITLE = 'Me & U';
const MUSIC_ARTIST = 'Tems';

/* =========================================================
  PÁGINA DE AMOR — TEMPLATE "ESSENCIAL"
  ========================================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* ---- 1) Corações a flutuar no hero ---- */
  var field = document.getElementById('heartsField');
  if (field && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var HEART_SVG = '<svg viewBox="0 0 32 29"><path d="M16 29 2.6 16.4C-2 12 .3 3.6 7.3 2.3c3.4-.6 6.8.9 8.7 3.8 1.9-2.9 5.3-4.4 8.7-3.8 7 1.3 9.3 9.7 4.7 14.1L16 29z"/></svg>';
    var total = 14;
    for (var i = 0; i < total; i++) {
      var h = document.createElement('div');
      h.className = 'heart';
      h.innerHTML = HEART_SVG; // SVG constante, sem dados externos.
      var left = Math.random() * 100;
      var delay = Math.random() * 10;
      var duration = 7 + Math.random() * 6;
      var scale = 0.6 + Math.random() * 0.8;
      h.style.left = left + '%';
      h.style.animationDelay = delay + 's';
      h.style.animationDuration = duration + 's';
      h.style.transform = 'scale(' + scale + ')';
      field.appendChild(h);
    }
  }

  /* ---- 2) Contador de tempo juntos ----
     Edita a data abaixo no index.html (data-inicio="AAAA-MM-DD") */
  var counterEl = document.getElementById('daysCount');
  if (counterEl) {
    var startAttr = counterEl.getAttribute('data-inicio');
    if (startAttr) {
      var start = new Date(startAttr + 'T00:00:00');
      var yearsEl = document.getElementById('yearsCount');
      var hoursEl = document.getElementById('hoursCount');
      var minutesEl = document.getElementById('minutesCount');
      var secondsEl = document.getElementById('secondsCount');

      function updateCounter() {
        var now = new Date();
        if (Number.isNaN(start.getTime()) || now < start) return;

        var years = now.getFullYear() - start.getFullYear();
        var anniversary = new Date(start);
        anniversary.setFullYear(start.getFullYear() + years);
        if (anniversary > now) {
          years--;
          anniversary = new Date(start);
          anniversary.setFullYear(start.getFullYear() + years);
        }

        var remainder = Math.floor((now - anniversary) / 1000);
        var days = Math.floor(remainder / 86400);
        var hours = Math.floor((remainder % 86400) / 3600);
        var minutes = Math.floor((remainder % 3600) / 60);
        var seconds = remainder % 60;

        yearsEl.textContent = years.toLocaleString('pt-PT');
        counterEl.textContent = days.toLocaleString('pt-PT');
        hoursEl.textContent = String(hours).padStart(2, '0');
        minutesEl.textContent = String(minutes).padStart(2, '0');
        secondsEl.textContent = String(seconds).padStart(2, '0');
      }

      updateCounter();
      window.setInterval(updateCounter, 1000);
    }
  }

  /* ---- 3) Envelope da carta: abre/fecha ---- */
  var envelope = document.getElementById('envelope');
  var letterBox = document.getElementById('letterBox');
  if (envelope && letterBox) {
    envelope.addEventListener('click', function () {
      var isOpen = letterBox.classList.toggle('open');
      envelope.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      if (isOpen) {
        setTimeout(function () {
          letterBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 200);
      }
    });
  }

  /* ---- 4) Galeria expansível + reveal ao rolar ---- */
  var photoCollage = document.getElementById('photoCollage');
  var galleryToggle = document.getElementById('galleryToggle');
  if (photoCollage && galleryToggle) {
    var photos = Array.prototype.slice.call(photoCollage.querySelectorAll('.polaroid'));
    var visiblePhotoCount = 6;
    var galleryExpanded = false;
    var photoObserver = null;

    function setupPhotoRevealObserver() {
      if (photoObserver) {
        photoObserver.disconnect();
      }

      if (!('IntersectionObserver' in window)) {
        photos.forEach(function (photo) {
          if (!photo.hidden) photo.classList.add('is-visible');
        });
        return;
      }

      photoObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            photoObserver.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.2,
        rootMargin: '0px 0px -10% 0px'
      });

      photos.forEach(function (photo) {
        if (!photo.hidden) photoObserver.observe(photo);
      });
    }

    function updateGallery() {
      photos.forEach(function (photo, index) {
        var shouldHide = !galleryExpanded && index >= visiblePhotoCount;
        photo.hidden = shouldHide;
        photo.classList.toggle('is-visible', false);
      });
      galleryToggle.hidden = photos.length <= visiblePhotoCount;
      galleryToggle.setAttribute('aria-expanded', galleryExpanded ? 'true' : 'false');
      galleryToggle.textContent = galleryExpanded ? 'Mostrar menos' : 'Ver mais ' + (photos.length - visiblePhotoCount) + ' fotos';
      setupPhotoRevealObserver();
    }

    galleryToggle.addEventListener('click', function () {
      galleryExpanded = !galleryExpanded;
      updateGallery();
      if (!galleryExpanded) {
        galleryToggle.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
    updateGallery();
  }

  /* ---- 5) Player de música de fundo do YouTube ---- */
  setupYouTubeMusicPlayer({
    videoId: YOUTUBE_VIDEO_ID,
    title: MUSIC_TITLE,
    artist: MUSIC_ARTIST,
    timeoutMs: 7000
  });
});

function setupYouTubeMusicPlayer(config) {
  var playerCard = document.getElementById('audioDock');
  var playButton = document.getElementById('audioPlay');
  var coverImage = document.getElementById('audioCoverImage');
  var titleElement = document.getElementById('audioNowPlaying');
  var artistElement = document.getElementById('audioArtist');
  var messageElement = document.getElementById('audioMessage');
  var messageTextElement = document.getElementById('audioMessageText');
  var fallbackLink = document.getElementById('audioYoutubeLink');
  var hiddenPlayerElement = document.getElementById('youtubePlayer');
  var player = null;
  var playerReady = false;
  var playingRequested = false;
  var startTimeout = null;
  var currentTrack = null;
  var loadedVideoId = null;

  if (!playButton || !playerCard || !hiddenPlayerElement) return;

  function normalizeTrack(track) {
    return {
      videoId: String(track.videoId || '').trim(),
      title: track.title || config.title,
      artist: track.artist || config.artist,
      button: track.button || null
    };
  }

  function isValidVideoId(videoId) {
    return /^[A-Za-z0-9_-]{11}$/.test(videoId) && videoId !== 'VIDEO_ID';
  }

  function updateTrackCard(track) {
    currentTrack = normalizeTrack(track);
    titleElement.textContent = currentTrack.title;
    artistElement.textContent = currentTrack.artist;
    if (coverImage) {
      coverImage.hidden = !isValidVideoId(currentTrack.videoId);
      coverImage.alt = 'Capa de ' + currentTrack.title;
      coverImage.onerror = function () { coverImage.hidden = true; };
      if (isValidVideoId(currentTrack.videoId)) {
        coverImage.src = 'https://img.youtube.com/vi/' + currentTrack.videoId + '/hqdefault.jpg';
      }
    }
    if (fallbackLink && isValidVideoId(currentTrack.videoId)) {
      fallbackLink.href = 'https://www.youtube.com/watch?v=' + currentTrack.videoId;
    }

    document.querySelectorAll('.track.active').forEach(function (item) {
      item.classList.remove('active', 'playing');
      item.setAttribute('aria-label', 'Tocar ' + item.getAttribute('data-track-title'));
    });
    if (currentTrack.button) {
      currentTrack.button.classList.add('active');
      currentTrack.button.setAttribute('aria-label', 'Tocar ' + currentTrack.title);
    }
  }

  function showFallback(message, offerYouTube) {
    window.clearTimeout(startTimeout);
    messageTextElement.textContent = message;
    messageElement.hidden = false;
    fallbackLink.hidden = !offerYouTube;
    playingRequested = false;
    playerCard.classList.remove('playing');
    playButton.classList.remove('playing');
    playButton.setAttribute('aria-label', 'Tocar música');
    playButton.setAttribute('aria-pressed', 'false');
  }

  function onPlayerReady() {
    playerReady = true;
    if (playingRequested && currentTrack) startPlayback();
  }

  function createPlayer() {
    if (player || !window.YT || !window.YT.Player) return;
    var initialTrack = currentTrack && isValidVideoId(currentTrack.videoId) ? currentTrack : normalizeTrack(config);
    if (!isValidVideoId(initialTrack.videoId)) return;
    loadedVideoId = initialTrack.videoId;
    player = new YT.Player('youtubePlayer', {
      width: '200',
      height: '200',
      videoId: initialTrack.videoId,
      playerVars: { autoplay: 0, controls: 0, playsinline: 1, rel: 0 },
      events: {
        onReady: onPlayerReady,
        onStateChange: function (event) {
          if (!window.YT) return;
          if (event.data === YT.PlayerState.PLAYING) {
            window.clearTimeout(startTimeout);
            fallbackLink.hidden = true;
            messageElement.hidden = true;
            playerCard.classList.add('playing');
            playingRequested = true;
            playButton.classList.add('playing');
            playButton.setAttribute('aria-label', 'Pausar música');
            playButton.setAttribute('aria-pressed', 'true');
            if (currentTrack && currentTrack.button) {
              currentTrack.button.classList.add('playing');
            }
          } else if (event.data === YT.PlayerState.PAUSED || event.data === YT.PlayerState.ENDED) {
            window.clearTimeout(startTimeout);
            playingRequested = false;
            playerCard.classList.remove('playing');
            playButton.classList.remove('playing');
            playButton.setAttribute('aria-label', 'Tocar música');
            playButton.setAttribute('aria-pressed', 'false');
            messageElement.hidden = event.data !== YT.PlayerState.ENDED;
            if (currentTrack && currentTrack.button) {
              currentTrack.button.classList.remove('playing');
              currentTrack.button.setAttribute('aria-label', 'Tocar ' + currentTrack.title);
            }
            if (event.data === YT.PlayerState.ENDED) messageElement.textContent = 'A música terminou.';
          } else if (event.data === YT.PlayerState.BUFFERING && playingRequested) {
            playerCard.classList.remove('playing');
            messageElement.hidden = true;
          }
        },
        onError: function () {
          showFallback('A música não arrancou. Toca outra vez ou', true);
        }
      }
    });
  }

  function startPlayback() {
    if (!currentTrack || !isValidVideoId(currentTrack.videoId)) {
      showFallback('Configura um ID válido de vídeo do YouTube no início de script.js.', false);
      return;
    }
    if (!playerReady || !player) {
      messageElement.hidden = true;
      window.clearTimeout(startTimeout);
      startTimeout = window.setTimeout(function () {
        if (playingRequested) showFallback('A música não arrancou. Toca outra vez ou', true);
      }, config.timeoutMs);
      return;
    }

    playingRequested = true;
    fallbackLink.hidden = true;
    messageElement.hidden = true;
    window.clearTimeout(startTimeout);
    startTimeout = window.setTimeout(function () {
      if (playingRequested && player.getPlayerState() !== YT.PlayerState.PLAYING) {
        showFallback('A música não arrancou. Toca outra vez ou', true);
      }
    }, config.timeoutMs);
    if (loadedVideoId === currentTrack.videoId) {
      player.playVideo();
    } else {
      loadedVideoId = currentTrack.videoId;
      player.loadVideoById(currentTrack.videoId);
    }
  }

  function chooseTrack(track) {
    updateTrackCard(track);
    if (!isValidVideoId(currentTrack.videoId)) {
      if (playerReady && player.getPlayerState() === YT.PlayerState.PLAYING) player.pauseVideo();
      document.querySelectorAll('.track.active').forEach(function (item) {
        item.classList.remove('active', 'playing');
      });
      showFallback('Adiciona um ID de vídeo válido do YouTube para esta música.', false);
      return;
    }
    playingRequested = true;
    createPlayer();
    if (playerReady) startPlayback();
    else {
      messageElement.hidden = true;
      window.clearTimeout(startTimeout);
      startTimeout = window.setTimeout(function () {
        if (playingRequested && (!playerReady || player.getPlayerState() !== YT.PlayerState.PLAYING)) {
          showFallback('A música não arrancou. Toca outra vez ou', true);
        }
      }, config.timeoutMs);
    }
  }

  function togglePlayback() {
    if (!currentTrack) updateTrackCard(config);
    if (!isValidVideoId(currentTrack.videoId)) {
      showFallback('Configura um ID válido de vídeo do YouTube no início de script.js.', false);
      return;
    }
    if (playerReady && player.getPlayerState() === YT.PlayerState.PLAYING) {
      playingRequested = false;
      window.clearTimeout(startTimeout);
      player.pauseVideo();
      return;
    }
    playingRequested = true;
    createPlayer();
    if (playerReady) startPlayback();
    else {
      messageElement.hidden = true;
      window.clearTimeout(startTimeout);
      startTimeout = window.setTimeout(function () {
        if (playingRequested && !playerReady) showFallback('A música não arrancou. Toca outra vez ou', true);
      }, config.timeoutMs);
    }
  }

  playButton.addEventListener('click', togglePlayback);
  document.querySelectorAll('.track[data-youtube-id]').forEach(function (track) {
    var trackButton = track.querySelector('.track-play');
    var videoContainer = track.querySelector('.track-video');

    if (!trackButton || !videoContainer) return;

    trackButton.addEventListener('click', function () {
      var videoId = track.getAttribute('data-youtube-id');
      if (!isValidVideoId(videoId)) return;

      if (track.classList.contains('expanded')) {
        track.classList.remove('expanded', 'active', 'playing');
        trackButton.setAttribute('aria-expanded', 'false');
        trackButton.setAttribute('aria-label', 'Reproduzir ' + track.getAttribute('data-track-title'));
        videoContainer.hidden = true;
        videoContainer.replaceChildren();
        return;
      }

      document.querySelectorAll('.track.expanded').forEach(function (openTrack) {
        openTrack.classList.remove('expanded', 'active', 'playing');
        var openButton = openTrack.querySelector('.track-play');
        var openVideo = openTrack.querySelector('.track-video');
        openButton.setAttribute('aria-expanded', 'false');
        openButton.setAttribute('aria-label', 'Reproduzir ' + openTrack.getAttribute('data-track-title'));
        openVideo.hidden = true;
        openVideo.replaceChildren();
      });

      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube.com/embed/' + encodeURIComponent(videoId) + '?autoplay=1&playsinline=1&rel=0';
      iframe.title = track.getAttribute('data-track-title') + ' — ' + track.getAttribute('data-track-artist');
      iframe.allow = 'autoplay; encrypted-media; picture-in-picture; web-share';
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.allowFullscreen = true;
      videoContainer.replaceChildren(iframe);
      videoContainer.hidden = false;
      track.classList.add('expanded', 'active', 'playing');
      trackButton.setAttribute('aria-expanded', 'true');
      trackButton.setAttribute('aria-label', 'Fechar vídeo de ' + track.getAttribute('data-track-title'));
    });
  });

  function onYouTubeIframeAPIReady() {
    if (isValidVideoId(config.videoId) || (currentTrack && isValidVideoId(currentTrack.videoId))) createPlayer();
  }

  window.onYouTubeIframeAPIReady = onYouTubeIframeAPIReady;
  if (window.YT && window.YT.Player) onYouTubeIframeAPIReady();
  updateTrackCard(config);
  if (!isValidVideoId(currentTrack.videoId)) {
    showFallback('Configura um ID válido de vídeo do YouTube no início de script.js.', false);
  }
  if (fallbackLink) {
    fallbackLink.addEventListener('click', function () {
      fallbackLink.target = '_blank';
      fallbackLink.rel = 'noopener noreferrer';
    });
  }
}
