/* =========================================================
  CONFIGURAÇÃO DE MÚSICA
  Troca estes valores para cada novo site/cliente.
  ========================================================= */
const MUSIC_AUDIO_SRC = 'fotos/musica.mp3';
const MUSIC_TITLE = 'Feliz Aniversário';
const MUSIC_ARTIST = 'Lizha James';

/* =========================================================
  PÁGINA DE AMOR — TEMPLATE "ESSENCIAL"
  ========================================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* ---- 1) Brilhos de aniversário no hero ---- */
  var field = document.getElementById('sparklesField');
  if (field && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var colors = ['var(--silver)', 'var(--rose)', 'var(--paper-2)'];
    var total = 24;
    for (var i = 0; i < total; i++) {
      var sparkle = document.createElement('span');
      var shape = i % 3;
      sparkle.className = 'sparkle ' + (shape === 0 ? 'sparkle-star' : shape === 1 ? 'sparkle-dot' : 'sparkle-strip');
      sparkle.style.left = Math.random() * 100 + '%';
      sparkle.style.top = Math.random() * 82 + '%';
      sparkle.style.color = colors[i % colors.length];
      sparkle.style.setProperty('--sparkle-size', 4 + Math.random() * 5 + 'px');
      sparkle.style.setProperty('--sparkle-delay', -Math.random() * 3 + 's');
      sparkle.style.setProperty('--sparkle-duration', 1.8 + Math.random() * 2.5 + 's');
      sparkle.style.setProperty('--sparkle-drift', Math.random() * 20 - 10 + 'px');
      field.appendChild(sparkle);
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

  /* ---- 4) Bolo de aniversário: soprar e fazer um desejo ---- */
  var birthdayCard = document.getElementById('birthdayCard');
  var blowStage = document.getElementById('blowStage');
  var wishStage = document.getElementById('wishStage');
  var blowCandles = document.getElementById('blowCandles');
  var makeWish = document.getElementById('makeWish');
  var wishConfirmation = document.getElementById('wishConfirmation');
  var birthdayFlames = Array.prototype.slice.call(document.querySelectorAll('.birthday-flame'));
  var birthdaySmoke = Array.prototype.slice.call(document.querySelectorAll('.birthday-smoke'));

  if (birthdayCard && blowStage && wishStage && blowCandles && makeWish && wishConfirmation && birthdayFlames.length && birthdaySmoke.length) {
    if ('IntersectionObserver' in window) {
      var birthdayObserver = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) {
          birthdayCard.classList.add('is-visible');
          birthdayObserver.disconnect();
        }
      }, { threshold: 0.2 });
      birthdayObserver.observe(birthdayCard);

      var birthdaySection = document.getElementById('birthdaySection');
      if (birthdaySection) {
        var audioDockObserver = new IntersectionObserver(function (entries) {
          document.body.classList.toggle('birthday-in-view', entries[0].isIntersecting);
        }, { threshold: 0.15 });
        audioDockObserver.observe(birthdaySection);
      }

      var giftSection = document.querySelector('.gift-section');
      if (giftSection) {
        var giftAudioDockObserver = new IntersectionObserver(function (entries) {
          document.body.classList.toggle('gift-in-view', entries[0].isIntersecting);
        }, { threshold: 0.15 });
        giftAudioDockObserver.observe(giftSection);
      }
    } else {
      birthdayCard.classList.add('is-visible');
    }

    blowCandles.addEventListener('click', function () {
      birthdayFlames.forEach(function (flame) {
        flame.classList.add('is-out');
      });
      birthdaySmoke.forEach(function (smoke) {
        smoke.classList.add('is-visible');
      });
      blowStage.hidden = true;
      wishStage.hidden = false;
      makeWish.focus();
    });

    makeWish.addEventListener('click', function () {
      makeWish.hidden = true;
      wishConfirmation.hidden = false;
      wishConfirmation.focus();
    });
  }

  /* ---- 5) Presente surpresa ---- */
  var giftBox = document.getElementById('giftBox');
  var giftReveal = document.getElementById('giftReveal');
  var giftHint = document.getElementById('giftHint');

  if (giftBox && giftReveal && giftHint) {
    giftBox.addEventListener('click', function () {
      var isOpen = giftBox.classList.toggle('is-open');
      giftBox.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      giftHint.textContent = isOpen ? '' : 'Toque para abrir';

      if (isOpen) {
        giftReveal.hidden = false;
        window.requestAnimationFrame(function () {
          giftReveal.classList.add('is-visible');
        });
        window.setTimeout(function () {
          giftReveal.scrollIntoView({
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
            block: 'center'
          });
        }, 180);
      } else {
        giftReveal.classList.remove('is-visible');
        window.setTimeout(function () {
          if (!giftBox.classList.contains('is-open')) giftReveal.hidden = true;
        }, 300);
      }
    });
  }

  /* ---- 4) Carrossel de fotos ---- */
  var carouselViewport = document.getElementById('photoCarouselViewport');
  if (carouselViewport) {
    var carouselSlides = Array.prototype.slice.call(carouselViewport.querySelectorAll('.photo-carousel-slide'));
    var photoPrevious = document.getElementById('photoPrevious');
    var photoNext = document.getElementById('photoNext');
    var photoCarouselCount = document.getElementById('photoCarouselCount');
    var currentPhotoIndex = 0;
    var reducePhotoMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function updatePhotoCount() {
      currentPhotoIndex = Math.max(0, Math.min(carouselSlides.length - 1, Math.round(carouselViewport.scrollLeft / carouselViewport.clientWidth)));
      photoCarouselCount.textContent = (currentPhotoIndex + 1) + ' / ' + carouselSlides.length;
    }

    function showPhoto(index) {
      currentPhotoIndex = Math.max(0, Math.min(carouselSlides.length - 1, index));
      carouselViewport.scrollTo({
        left: carouselSlides[currentPhotoIndex].offsetLeft - carouselSlides[0].offsetLeft,
        behavior: reducePhotoMotion ? 'auto' : 'smooth'
      });
      photoCarouselCount.textContent = (currentPhotoIndex + 1) + ' / ' + carouselSlides.length;
    }

    photoPrevious.addEventListener('click', function () {
      showPhoto(currentPhotoIndex - 1);
    });
    photoNext.addEventListener('click', function () {
      showPhoto(currentPhotoIndex + 1);
    });
    carouselViewport.addEventListener('scroll', updatePhotoCount, { passive: true });
    carouselViewport.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showPhoto(currentPhotoIndex - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        showPhoto(currentPhotoIndex + 1);
      }
    });
    window.addEventListener('resize', function () {
      showPhoto(currentPhotoIndex);
    });
  }

  /* ---- 5) Player de música local ---- */
  setupYouTubeMusicPlayer({
    src: MUSIC_AUDIO_SRC,
    title: MUSIC_TITLE,
    artist: MUSIC_ARTIST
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
  var backgroundAudio = document.getElementById('backgroundAudio');
  var fallbackLink = document.getElementById('audioYoutubeLink');
  var hiddenPlayerElement = document.getElementById('youtubePlayer');
  var player = null;
  var playerReady = false;
  var playingRequested = false;
  var playbackFailed = false;
  var startTimeout = null;
  var currentTrack = null;
  var loadedVideoId = null;

  if (!playButton || !playerCard) return;

  if (backgroundAudio) {
    titleElement.textContent = config.title;
    artistElement.textContent = config.artist;
    if (coverImage) coverImage.hidden = true;
    backgroundAudio.src = config.src;
    var audioChannel = 'BroadcastChannel' in window ? new BroadcastChannel('parabens-music') : null;
    var audioInstanceId = Math.random().toString(36).slice(2);

    if (audioChannel) {
      audioChannel.addEventListener('message', function (event) {
        if (event.data && event.data.type === 'playing' && event.data.id !== audioInstanceId) {
          backgroundAudio.pause();
        }
      });
    }

    function showAudioError(error) {
      var unsupported = (error && error.name === 'NotSupportedError') || (backgroundAudio.error && backgroundAudio.error.code === 4);
      messageTextElement.textContent = unsupported
        ? 'Não foi possível abrir o áudio nesta prévia. Acesse o site por um servidor local.'
        : 'Toque no botão para iniciar a música.';
      messageElement.hidden = false;
    }

    function requestAudioPlayback() {
      messageElement.hidden = true;
      var playRequest = backgroundAudio.play();
      if (playRequest && typeof playRequest.catch === 'function') {
        playRequest.catch(showAudioError);
      }
    }

    backgroundAudio.addEventListener('play', function () {
      if (audioChannel) {
        audioChannel.postMessage({ type: 'playing', id: audioInstanceId });
      }
      messageElement.hidden = true;
      playerCard.classList.add('playing');
      playButton.classList.add('playing');
      playButton.setAttribute('aria-label', 'Pausar música');
      playButton.setAttribute('aria-pressed', 'true');
    });
    backgroundAudio.addEventListener('pause', function () {
      playerCard.classList.remove('playing');
      playButton.classList.remove('playing');
      playButton.setAttribute('aria-label', 'Tocar música');
      playButton.setAttribute('aria-pressed', 'false');
    });
    backgroundAudio.addEventListener('ended', function () {
      playerCard.classList.remove('playing');
      playButton.classList.remove('playing');
      playButton.setAttribute('aria-label', 'Tocar música');
      playButton.setAttribute('aria-pressed', 'false');
    });
    backgroundAudio.addEventListener('error', function () {
      showAudioError();
    });
    playButton.addEventListener('click', function () {
      if (backgroundAudio.paused) {
        requestAudioPlayback();
      } else {
        backgroundAudio.pause();
      }
    });

    requestAudioPlayback();
    return;
  }

  if (!hiddenPlayerElement) return;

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
    messageTextElement.textContent = message.replace(/\s+ou$/, '.');
    messageElement.hidden = false;
    fallbackLink.hidden = true;
    playingRequested = false;
    playbackFailed = false;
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
    var playerVars = { autoplay: 1, controls: 0, playsinline: 1, rel: 0 };
    if (window.location.origin && window.location.origin !== 'null') {
      playerVars.origin = window.location.origin;
    }
    player = new YT.Player('youtubePlayer', {
      width: '200',
      height: '200',
      videoId: initialTrack.videoId,
      playerVars: playerVars,
      events: {
        onReady: onPlayerReady,
        onStateChange: function (event) {
          if (!window.YT) return;
          if (event.data === YT.PlayerState.PLAYING) {
            window.clearTimeout(startTimeout);
            fallbackLink.hidden = true;
            messageElement.hidden = true;
            playbackFailed = false;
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
  if (isValidVideoId(currentTrack.videoId)) {
    playingRequested = true;
    createPlayer();
    if (playerReady) {
      startPlayback();
    } else {
      window.clearTimeout(startTimeout);
      startTimeout = window.setTimeout(function () {
        if (playingRequested && !playerReady) {
          showFallback('A música não iniciou automaticamente. Toque para reproduzir ou', true);
        }
      }, config.timeoutMs);
    }
  }
}
