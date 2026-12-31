(function () {
  'use strict';

  var zodiac = window.ZodiacApp;
  if (!zodiac) {
    return;
  }

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var BG_CONSTELLATION_LAYOUT = {
    aries: { left: '3%', top: '12%', width: '138px', rotate: '-8deg', duration: '21s', delay: '-2s' },
    touro: { left: '81%', top: '10%', width: '156px', rotate: '6deg', duration: '25s', delay: '-6s' },
    gemeos: { left: '16%', top: '6%', width: '132px', rotate: '4deg', duration: '24s', delay: '-11s' },
    cancer: { left: '70%', top: '7%', width: '126px', rotate: '-5deg', duration: '20s', delay: '-4s' },
    leao: { left: '2%', top: '36%', width: '162px', rotate: '-4deg', duration: '26s', delay: '-8s' },
    virgem: { left: '83%', top: '34%', width: '164px', rotate: '7deg', duration: '23s', delay: '-14s' },
    libra: { left: '4%', top: '60%', width: '136px', rotate: '9deg', duration: '22s', delay: '-3s' },
    escorpiao: { left: '82%', top: '58%', width: '158px', rotate: '-6deg', duration: '27s', delay: '-9s' },
    sagitario: { left: '2%', top: '80%', width: '166px', rotate: '-5deg', duration: '24s', delay: '-12s' },
    capricornio: { left: '81%', top: '79%', width: '152px', rotate: '5deg', duration: '21s', delay: '-5s' },
    aquario: { left: '22%', top: '84%', width: '146px', rotate: '4deg', duration: '28s', delay: '-16s' },
    peixes: { left: '66%', top: '83%', width: '154px', rotate: '-7deg', duration: '25s', delay: '-7s' }
  };

  var ELEMENT_PARTICLE_COLORS = {
    fogo: ['#f97316', '#fb923c', '#fde047', '#ffffff'],
    terra: ['#10b981', '#34d399', '#eab308', '#d1fae5'],
    ar: ['#38bdf8', '#818cf8', '#bae6fd', '#ffffff'],
    agua: ['#818cf8', '#22d3ee', '#c084fc', '#e0f2fe'],
    default: ['#e2b764', '#f3d794', '#ffffff']
  };

  var oracleCard = document.getElementById('oracle-card');
  var auroraBlurCanvas = document.getElementById('aurora-blur-canvas');
  var bgConstellations = document.getElementById('bg-constellations');
  var cosmosCanvas = document.getElementById('cosmos-canvas');
  var form = document.getElementById('zodiac-form');
  var submitBtn = form ? form.querySelector('.btn-primary') : null;
  var brandMonogram = document.querySelector('.brand-monogram');
  var emblemRing = document.querySelector('.emblem-ring');
  var constellationBox = document.querySelector('.constellation-box');
  var birthdateInput = document.getElementById('birthdate');
  var formRandomBtn = document.getElementById('form-random-btn');
  var formError = document.getElementById('form-error');
  var resultSection = document.getElementById('result-section');
  var resultSymbol = document.getElementById('result-symbol');
  var resultName = document.getElementById('result-name');
  var resultElementBadge = document.getElementById('result-element-badge');
  var resultRange = document.getElementById('result-range');
  var resultBirthSummary = document.getElementById('result-birth-summary');
  var resultCuspNote = document.getElementById('result-cusp-note');
  var constellationSvg = document.getElementById('constellation-svg');
  var metaElement = document.getElementById('meta-element');
  var metaRuler = document.getElementById('meta-ruler');
  var metaQuality = document.getElementById('meta-quality');
  var metaCompatibility = document.getElementById('meta-compatibility');
  var resultDescription = document.getElementById('result-description');
  var resultTraits = document.getElementById('result-traits');
  var copyBtn = document.getElementById('copy-btn');
  var copyLinkBtn = document.getElementById('copy-link-btn');
  var randomBtn = document.getElementById('random-btn');
  var resetBtn = document.getElementById('reset-btn');
  var historyBar = document.getElementById('history-bar');
  var historyList = document.getElementById('history-list');
  var historyClearBtn = document.getElementById('history-clear-btn');
  var signsGrid = document.getElementById('signs-grid');
  var elementFilters = document.getElementById('element-filters');
  var ecoToggleBtn = document.getElementById('eco-toggle-btn');
  var ecoToggleLabel = document.getElementById('eco-toggle-label');
  var toastEl = document.getElementById('toast');
  var compatForm = document.getElementById('compat-form');
  var compatSignA = document.getElementById('compat-sign-a');
  var compatSignB = document.getElementById('compat-sign-b');
  var compatDateA = document.getElementById('compat-date-a');
  var compatDateB = document.getElementById('compat-date-b');
  var compatError = document.getElementById('compat-error');
  var compatSwapBtn = document.getElementById('compat-swap-btn');
  var compatRandomBtn = document.getElementById('compat-random-btn');
  var compatResult = document.getElementById('compat-result');
  var compatSymbolA = document.getElementById('compat-symbol-a');
  var compatNameA = document.getElementById('compat-name-a');
  var compatElementA = document.getElementById('compat-element-a');
  var compatSymbolB = document.getElementById('compat-symbol-b');
  var compatNameB = document.getElementById('compat-name-b');
  var compatElementB = document.getElementById('compat-element-b');
  var compatScoreValue = document.getElementById('compat-score-value');
  var compatScoreLevel = document.getElementById('compat-score-level');
  var compatMeterFill = document.getElementById('compat-meter-fill');
  var compatSummary = document.getElementById('compat-summary');
  var compatHighlights = document.getElementById('compat-highlights');

  var currentState = {
    sign: null,
    birthdayInfo: null,
    parsedDate: null
  };
  var copyFeedbackTimer = null;
  var copyLinkFeedbackTimer = null;
  var HISTORY_STORAGE_KEY = 'signos_recent_history';
  var MAX_HISTORY_ITEMS = 5;
  var EFFECTS_STORAGE_KEY = 'signos_effects_mode';
  var isEcoMode = prefersReducedMotion;
  var allMagnets = [];
  var toastTimer = null;
  var summaryAnimFrame = null;
  var cosmosController = null;
  var auroraController = null;
  var traitMagnets = [];

  function initAuroraBlur() {
    var AuroraBlur = window.AuroraBlur;
    if (!AuroraBlur || typeof AuroraBlur.create !== 'function' || !auroraBlurCanvas) {
      return null;
    }
    return AuroraBlur.create(auroraBlurCanvas, {
      palette: 'default',
      curtains: 0.42,
      grain: 0.032,
      opacity: 1,
      cursorInteraction: true,
      cursorGlow: 0.52,
      cursorWarp: 0.45,
      cursorRadius: 0.32
    });
  }

  function initCosmosCanvas() {
    if (!cosmosCanvas || typeof cosmosCanvas.getContext !== 'function') {
      return null;
    }

    var ctx = cosmosCanvas.getContext('2d');
    if (!ctx) {
      return null;
    }

    var width = 0;
    var height = 0;
    var dpr = 1;
    var stars = [];
    var particles = [];
    var shootingStars = [];
    var pointerX = 0;
    var pointerY = 0;
    var smoothX = 0;
    var smoothY = 0;
    var nextShootTime = performance.now() + 2600;

    function buildStars() {
      stars = [];
      var count = 105;
      for (var i = 0; i < count; i += 1) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: 0.6 + Math.random() * 1.45,
          depth: 0.25 + Math.random() * 0.9,
          alphaBase: 0.25 + Math.random() * 0.6,
          twinkleSpeed: 0.0012 + Math.random() * 0.0025,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth || 1024;
      height = window.innerHeight || 768;
      cosmosCanvas.width = Math.floor(width * dpr);
      cosmosCanvas.height = Math.floor(height * dpr);
      cosmosCanvas.style.width = width + 'px';
      cosmosCanvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStars();
    }

    function spawnShootingStar() {
      var startX = Math.random() * width * 0.75;
      var startY = Math.random() * height * 0.35;
      var speed = 9 + Math.random() * 5;
      var angle = 0.38 + Math.random() * 0.22;
      shootingStars.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 70 + Math.random() * 65,
        life: 0,
        maxLife: 42 + Math.floor(Math.random() * 18)
      });
    }

    function spawnBurst(originX, originY, elementKey) {
      if (prefersReducedMotion) {
        return;
      }
      var palette =
        ELEMENT_PARTICLE_COLORS[elementKey] || ELEMENT_PARTICLE_COLORS.default;
      var count = 36;
      for (var i = 0; i < count; i += 1) {
        var angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
        var speed = 1.6 + Math.random() * 4.4;
        particles.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1.6 + Math.random() * 2.6,
          color: palette[i % palette.length],
          life: 0,
          maxLife: 44 + Math.floor(Math.random() * 28)
        });
      }
    }

    function drawStatic() {
      ctx.clearRect(0, 0, width, height);
      for (var i = 0; i < stars.length; i += 1) {
        var s = stars[i];
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, ' + s.alphaBase.toFixed(2) + ')';
        ctx.fill();
      }
    }

    var isPaused = isEcoMode;
    var rafId = 0;

    function tick(now) {
      if (isPaused) {
        rafId = 0;
        return;
      }
      ctx.clearRect(0, 0, width, height);

      smoothX += (pointerX - smoothX) * 0.05;
      smoothY += (pointerY - smoothY) * 0.05;

      for (var i = 0; i < stars.length; i += 1) {
        var s = stars[i];
        var twinkle = 0.55 + 0.45 * Math.sin(now * s.twinkleSpeed + s.phase);
        var alpha = s.alphaBase * twinkle;
        var sx = s.x + smoothX * 18 * s.depth;
        var sy = s.y + smoothY * 14 * s.depth;

        ctx.beginPath();
        ctx.arc(sx, sy, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, ' + alpha.toFixed(3) + ')';
        ctx.fill();
      }

      if (now >= nextShootTime) {
        spawnShootingStar();
        nextShootTime = now + 3600 + Math.random() * 3200;
      }

      for (var j = shootingStars.length - 1; j >= 0; j -= 1) {
        var st = shootingStars[j];
        st.x += st.vx;
        st.y += st.vy;
        st.life += 1;

        var progress = st.life / st.maxLife;
        var fade = Math.sin(progress * Math.PI);
        var mag = Math.hypot(st.vx, st.vy) || 1;
        var tailX = st.x - (st.vx / mag) * st.length;
        var tailY = st.y - (st.vy / mag) * st.length;

        var grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
        grad.addColorStop(0, 'rgba(255, 255, 255, ' + (0.85 * fade).toFixed(3) + ')');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        if (st.life >= st.maxLife) {
          shootingStars.splice(j, 1);
        }
      }

      for (var k = particles.length - 1; k >= 0; k -= 1) {
        var p = particles[k];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.life += 1;

        var alphaP = Math.max(0, 1 - p.life / p.maxLife);
        ctx.save();
        ctx.globalAlpha = alphaP;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (0.4 + 0.6 * alphaP), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (p.life >= p.maxLife) {
          particles.splice(k, 1);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener('resize', resize);

    if (isPaused) {
      drawStatic();
    } else {
      window.addEventListener('pointermove', function (event) {
        if (isPaused) {
          return;
        }
        pointerX = (event.clientX / (width || 1) - 0.5) * 2;
        pointerY = (event.clientY / (height || 1) - 0.5) * 2;
      });
      rafId = window.requestAnimationFrame(tick);
    }

    return {
      burst: function (x, y, elementKey) {
        if (!isPaused) {
          spawnBurst(x, y, elementKey);
        }
      },
      setPaused: function (nextPaused) {
        isPaused = Boolean(nextPaused);
        if (isPaused) {
          if (rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
          }
          drawStatic();
        } else if (!rafId) {
          rafId = window.requestAnimationFrame(tick);
        }
      }
    };
  }

  function triggerParticleBurst(elementKey) {
    if (!cosmosController) {
      return;
    }
    var target = resultSymbol || oracleCard;
    var rect = target ? target.getBoundingClientRect() : null;
    var x = rect && rect.width > 0 ? rect.left + rect.width / 2 : window.innerWidth / 2;
    var y = rect && rect.height > 0 ? rect.top + rect.height / 2 : window.innerHeight * 0.35;
    cosmosController.burst(x, y, elementKey);
  }

  function initCardSpotlight() {
    if (!oracleCard || prefersReducedMotion) {
      return;
    }
    oracleCard.addEventListener('pointermove', function (event) {
      var rect = oracleCard.getBoundingClientRect();
      oracleCard.style.setProperty('--mouse-x', event.clientX - rect.left + 'px');
      oracleCard.style.setProperty('--mouse-y', event.clientY - rect.top + 'px');
    });
  }

  function showError(message) {
    formError.textContent = message;
    formError.hidden = false;
  }

  function clearError() {
    formError.textContent = '';
    formError.hidden = true;
  }

  function showToast(message) {
    if (!toastEl) {
      return;
    }
    if (toastTimer) {
      clearTimeout(toastTimer);
    }
    toastEl.textContent = message;
    toastEl.hidden = false;
    toastEl.style.animation = 'none';
    void toastEl.offsetWidth;
    toastEl.style.animation = '';
    toastTimer = setTimeout(function () {
      toastEl.hidden = true;
      toastTimer = null;
    }, 2400);
  }

  function formatBirthSummaryText(info, ageValue, daysValue) {
    var parts = ['Nascimento em ' + info.formattedDate];

    if (ageValue !== null) {
      parts.push(ageValue === 1 ? '1 ano' : ageValue + ' anos');
    }

    if (info.isBirthdayToday) {
      parts.push('Feliz aniversário hoje!');
    } else if (daysValue === 1) {
      parts.push('Falta 1 dia para o próximo aniversário');
    } else if (daysValue > 1) {
      parts.push('Faltam ' + daysValue + ' dias para o próximo aniversário');
    }

    return parts.join(' • ');
  }

  function animateBirthSummary(info) {
    if (summaryAnimFrame) {
      window.cancelAnimationFrame(summaryAnimFrame);
      summaryAnimFrame = null;
    }

    if (prefersReducedMotion) {
      resultBirthSummary.textContent = formatBirthSummaryText(
        info,
        info.age,
        info.daysUntilNextBirthday
      );
      return;
    }

    var duration = 560;
    var start = performance.now();

    function step(now) {
      var progress = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var animatedAge =
        info.age !== null ? Math.round(info.age * eased) : null;
      var animatedDays = Math.round(info.daysUntilNextBirthday * eased);

      resultBirthSummary.textContent = formatBirthSummaryText(
        info,
        animatedAge,
        animatedDays
      );

      if (progress < 1) {
        summaryAnimFrame = window.requestAnimationFrame(step);
      } else {
        summaryAnimFrame = null;
      }
    }

    summaryAnimFrame = window.requestAnimationFrame(step);
  }

  function renderConstellation(sign) {
    if (!constellationSvg || !sign || !sign.constellation) {
      return;
    }
    constellationSvg.innerHTML = '';

    var stars = sign.constellation.stars || [];
    var lines = sign.constellation.lines || [];

    for (var i = 0; i < lines.length; i += 1) {
      var pair = lines[i];
      var p1 = stars[pair[0]];
      var p2 = stars[pair[1]];
      if (!p1 || !p2) {
        continue;
      }
      var lineLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      var line = document.createElementNS(SVG_NS, 'line');
      line.setAttribute('x1', String(p1[0]));
      line.setAttribute('y1', String(p1[1]));
      line.setAttribute('x2', String(p2[0]));
      line.setAttribute('y2', String(p2[1]));
      line.setAttribute('class', 'constellation-line');
      line.style.setProperty('--line-len', lineLen.toFixed(1));
      line.style.setProperty('--line-delay', (0.08 + i * 0.08).toFixed(2) + 's');
      constellationSvg.appendChild(line);
    }

    for (var j = 0; j < stars.length; j += 1) {
      var pt = stars[j];
      var starSize =
        sign.constellation.starSizes && sign.constellation.starSizes[j]
          ? sign.constellation.starSizes[j]
          : j === 0
            ? 2.6
            : 2;
      var starDelay = (0.05 + j * 0.06).toFixed(2) + 's';

      var halo = document.createElementNS(SVG_NS, 'circle');
      halo.setAttribute('cx', String(pt[0]));
      halo.setAttribute('cy', String(pt[1]));
      halo.setAttribute('r', (starSize * 2.4).toFixed(1));
      halo.setAttribute('class', 'constellation-star-halo');
      halo.style.setProperty('--star-delay', starDelay);
      halo.style.setProperty('--twinkle-dur', (2.1 + (j % 4) * 0.45).toFixed(2) + 's');
      constellationSvg.appendChild(halo);

      var dot = document.createElementNS(SVG_NS, 'circle');
      dot.setAttribute('cx', String(pt[0]));
      dot.setAttribute('cy', String(pt[1]));
      dot.setAttribute('r', String(starSize));
      dot.setAttribute('class', 'constellation-star');
      dot.style.setProperty('--star-delay', starDelay);
      constellationSvg.appendChild(dot);
    }
  }

  function buildBackgroundConstellations() {
    if (!bgConstellations) {
      return;
    }
    bgConstellations.innerHTML = '';
    var fragment = document.createDocumentFragment();

    for (var i = 0; i < zodiac.ZODIAC_SIGNS.length; i += 1) {
      var sign = zodiac.ZODIAC_SIGNS[i];
      var layout = BG_CONSTELLATION_LAYOUT[sign.id];
      if (!layout || !sign.constellation) {
        continue;
      }

      var item = document.createElement('div');
      item.className = 'bg-constellation-item';
      item.setAttribute('data-sign-id', sign.id);
      item.style.left = layout.left;
      item.style.top = layout.top;
      item.style.width = layout.width;
      item.style.setProperty('--bg-rot', layout.rotate);
      item.style.setProperty('--float-dur', layout.duration);
      item.style.setProperty('--float-delay', layout.delay);

      var svg = document.createElementNS(SVG_NS, 'svg');
      svg.setAttribute('viewBox', '0 0 180 110');
      svg.setAttribute('class', 'bg-constellation-svg');

      var stars = sign.constellation.stars || [];
      var lines = sign.constellation.lines || [];
      var starSizes = sign.constellation.starSizes || [];

      for (var l = 0; l < lines.length; l += 1) {
        var pair = lines[l];
        var p1 = stars[pair[0]];
        var p2 = stars[pair[1]];
        if (!p1 || !p2) {
          continue;
        }
        var line = document.createElementNS(SVG_NS, 'line');
        line.setAttribute('x1', String(p1[0]));
        line.setAttribute('y1', String(p1[1]));
        line.setAttribute('x2', String(p2[0]));
        line.setAttribute('y2', String(p2[1]));
        line.setAttribute('class', 'bg-constellation-line');
        svg.appendChild(line);
      }

      for (var s = 0; s < stars.length; s += 1) {
        var pt = stars[s];
        var dot = document.createElementNS(SVG_NS, 'circle');
        dot.setAttribute('cx', String(pt[0]));
        dot.setAttribute('cy', String(pt[1]));
        dot.setAttribute('r', String(starSizes[s] || 2));
        dot.setAttribute('class', 'bg-constellation-star');
        svg.appendChild(dot);
      }

      item.appendChild(svg);
      fragment.appendChild(item);
    }

    bgConstellations.appendChild(fragment);

    if (!prefersReducedMotion) {
      window.addEventListener('pointermove', function (event) {
        var w = window.innerWidth || 1;
        var h = window.innerHeight || 1;
        var offsetX = (0.5 - event.clientX / w) * 16;
        var offsetY = (0.5 - event.clientY / h) * 16;
        bgConstellations.style.transform =
          'translate3d(' + offsetX.toFixed(1) + 'px, ' + offsetY.toFixed(1) + 'px, 0)';
      });
    }
  }

  function setActiveBackgroundConstellation(signId) {
    if (!bgConstellations) {
      return;
    }
    var items = bgConstellations.querySelectorAll('.bg-constellation-item');
    for (var i = 0; i < items.length; i += 1) {
      var isMatch = items[i].getAttribute('data-sign-id') === signId;
      items[i].classList.toggle('is-active', isMatch);
    }
  }

  function setActiveExplorerTile(signId) {
    var tiles = signsGrid.querySelectorAll('.sign-tile');
    for (var i = 0; i < tiles.length; i += 1) {
      var isMatch = tiles[i].getAttribute('data-sign-id') === signId;
      tiles[i].classList.toggle('is-active', isMatch);
      tiles[i].setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    }
  }

  function clearTraitMagnets() {
    for (var i = 0; i < traitMagnets.length; i += 1) {
      traitMagnets[i].destroy();
    }
    traitMagnets = [];
  }

  function renderSign(sign, options) {
    var opts = options || {};
    var parsedDate = opts.parsedDate || null;
    var birthdayInfo = opts.birthdayInfo || null;

    currentState.sign = sign;
    currentState.birthdayInfo = birthdayInfo;
    currentState.parsedDate = parsedDate;

    syncUrlState(sign, parsedDate);
    if (!opts.skipHistory) {
      recordHistory(sign, parsedDate);
    }

    document.body.setAttribute('data-element', sign.elementKey);
    if (auroraController) {
      auroraController.setPalette(sign.elementKey);
    }

    resultSymbol.textContent = sign.symbol;
    resultName.textContent = sign.name;
    resultElementBadge.textContent = 'Elemento ' + sign.element;
    resultRange.textContent = sign.dateRange;
    metaElement.textContent = sign.element;
    metaRuler.textContent = sign.ruler;
    metaQuality.textContent = sign.quality;
    metaCompatibility.textContent = sign.compatibility.join(', ');
    resultDescription.textContent = sign.description;

    clearTraitMagnets();
    resultTraits.innerHTML = '';
    var Magnet = window.Magnet;
    for (var i = 0; i < sign.traits.length; i += 1) {
      if (Magnet && typeof Magnet.attach === 'function') {
        var li = document.createElement('li');
        li.className = 'magnet-wrapper magnet-wrapper--trait';

        var inner = document.createElement('div');
        inner.className = 'magnet-inner';

        var pill = document.createElement('span');
        pill.className = 'trait-pill';
        pill.style.setProperty('--trait-index', String(i));
        pill.textContent = sign.traits[i];

        inner.appendChild(pill);
        li.appendChild(inner);
        resultTraits.appendChild(li);

        var traitMagnet = Magnet.attach(pill, {
          wrapper: li,
          inner: inner,
          padding: 36,
          magnetStrength: 2.5,
          maxOffset: 12,
          tilt: 9,
          scale: 1.06,
          exclusive: true
        });
        if (traitMagnet) {
          traitMagnets.push(traitMagnet);
        }
      } else {
        var fallbackLi = document.createElement('li');
        fallbackLi.className = 'trait-pill';
        fallbackLi.style.setProperty('--trait-index', String(i));
        fallbackLi.textContent = sign.traits[i];
        resultTraits.appendChild(fallbackLi);
      }
    }

    if (birthdayInfo) {
      resultBirthSummary.hidden = false;
      animateBirthSummary(birthdayInfo);
    } else {
      if (summaryAnimFrame) {
        window.cancelAnimationFrame(summaryAnimFrame);
        summaryAnimFrame = null;
      }
      resultBirthSummary.textContent = '';
      resultBirthSummary.hidden = true;
    }

    var showCusp = Boolean(parsedDate && zodiac.isCuspDate(parsedDate.month, parsedDate.day));
    resultCuspNote.hidden = !showCusp;

    renderConstellation(sign);

    resultSection.hidden = false;
    resultSection.classList.remove('is-revealing');
    void resultSection.offsetWidth;
    resultSection.classList.add('is-revealing');

    setActiveExplorerTile(sign.id);
    setActiveBackgroundConstellation(sign.id);
    resetCopyButtonLabel();

    window.requestAnimationFrame(function () {
      triggerParticleBurst(sign.elementKey);
    });
  }

  function buildExplorerGrid() {
    var fragment = document.createDocumentFragment();
    for (var i = 0; i < zodiac.ZODIAC_SIGNS.length; i += 1) {
      var sign = zodiac.ZODIAC_SIGNS[i];
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sign-tile';
      btn.style.setProperty('--tile-index', String(i));
      btn.setAttribute('data-sign-id', sign.id);
      btn.setAttribute('data-element-key', sign.elementKey);
      btn.setAttribute('aria-pressed', 'false');
      btn.setAttribute('role', 'listitem');

      var symbolEl = document.createElement('span');
      symbolEl.className = 'sign-tile-symbol';
      symbolEl.setAttribute('aria-hidden', 'true');
      symbolEl.textContent = sign.symbol;

      var textEl = document.createElement('span');
      textEl.className = 'sign-tile-text';

      var nameEl = document.createElement('span');
      nameEl.className = 'sign-tile-name';
      nameEl.textContent = sign.name;

      var datesEl = document.createElement('span');
      datesEl.className = 'sign-tile-dates';
      datesEl.textContent = sign.shortDateRange;

      textEl.appendChild(nameEl);
      textEl.appendChild(datesEl);
      btn.appendChild(symbolEl);
      btn.appendChild(textEl);

      fragment.appendChild(btn);
    }
    signsGrid.appendChild(fragment);
  }

  function applyElementFilter(elementKey) {
    if (!signsGrid) {
      return;
    }
    var tiles = signsGrid.querySelectorAll('.sign-tile');
    for (var i = 0; i < tiles.length; i += 1) {
      var tile = tiles[i];
      var matches = elementKey === 'all' || tile.getAttribute('data-element-key') === elementKey;
      var container = tile.closest('.magnet-wrapper') || tile;
      container.hidden = !matches;
    }
    if (elementFilters) {
      var chips = elementFilters.querySelectorAll('.filter-chip');
      for (var j = 0; j < chips.length; j += 1) {
        var isCurrent = chips[j].getAttribute('data-element-filter') === elementKey;
        chips[j].classList.toggle('is-active', isCurrent);
        chips[j].setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
      }
    }
  }

  function initElementFilters() {
    if (!elementFilters) {
      return;
    }
    elementFilters.addEventListener('click', function (event) {
      var chip = event.target.closest('.filter-chip');
      if (!chip) {
        return;
      }
      var filterKey = chip.getAttribute('data-element-filter') || 'all';
      applyElementFilter(filterKey);
    });
  }

  function loadEcoModePreference() {
    try {
      var saved = window.localStorage.getItem(EFFECTS_STORAGE_KEY);
      if (saved === 'eco') {
        return true;
      }
      if (saved === 'full') {
        return false;
      }
    } catch (err) {
      // Ignore storage errors
    }
    return prefersReducedMotion;
  }

  function saveEcoModePreference(eco) {
    try {
      window.localStorage.setItem(EFFECTS_STORAGE_KEY, eco ? 'eco' : 'full');
    } catch (err) {
      // Ignore storage errors
    }
  }

  function applyEcoMode(eco, persist) {
    isEcoMode = Boolean(eco);
    document.body.classList.toggle('is-eco-mode', isEcoMode);

    if (ecoToggleBtn) {
      ecoToggleBtn.setAttribute('aria-pressed', isEcoMode ? 'true' : 'false');
    }
    if (ecoToggleLabel) {
      ecoToggleLabel.textContent = isEcoMode ? 'Modo econômico' : 'Efeitos: Ativos';
    }

    if (auroraController && typeof auroraController.update === 'function') {
      auroraController.update({
        paused: isEcoMode,
        cursorInteraction: !isEcoMode
      });
    }
    if (cosmosController && typeof cosmosController.setPaused === 'function') {
      cosmosController.setPaused(isEcoMode);
    }
    for (var i = 0; i < allMagnets.length; i += 1) {
      if (allMagnets[i] && typeof allMagnets[i].update === 'function') {
        allMagnets[i].update({ disabled: isEcoMode });
      }
    }
    for (var j = 0; j < traitMagnets.length; j += 1) {
      if (traitMagnets[j] && typeof traitMagnets[j].update === 'function') {
        traitMagnets[j].update({ disabled: isEcoMode });
      }
    }

    if (persist) {
      saveEcoModePreference(isEcoMode);
    }
  }

  function initEcoModeToggle() {
    isEcoMode = loadEcoModePreference();
    applyEcoMode(isEcoMode, false);

    if (!ecoToggleBtn) {
      return;
    }
    ecoToggleBtn.addEventListener('click', function () {
      applyEcoMode(!isEcoMode, true);
      showToast(isEcoMode ? 'Modo econômico ativado' : 'Efeitos visuais ativados');
    });
  }

  function initMagnets() {
    var Magnet = window.Magnet;
    if (!Magnet || typeof Magnet.attach !== 'function') {
      return;
    }

    if (brandMonogram) {
      Magnet.attach(brandMonogram, {
        padding: 56,
        magnetStrength: 2.6,
        maxOffset: 12,
        tilt: 12,
        scale: 1.05,
        wrapperClassName: 'magnet-wrapper--monogram'
      });
    }

    if (submitBtn) {
      Magnet.attach(submitBtn, {
        padding: 96,
        magnetStrength: 2.2,
        maxOffset: 20,
        tilt: 10,
        scale: 1.04,
        wrapperClassName: 'magnet-wrapper--submit'
      });
    }

    if (formRandomBtn) {
      Magnet.attach(formRandomBtn, {
        padding: 60,
        magnetStrength: 2.8,
        maxOffset: 14,
        scale: 1.03
      });
    }

    if (emblemRing) {
      Magnet.attach(emblemRing, {
        padding: 76,
        magnetStrength: 3,
        maxOffset: 14,
        tilt: 14,
        scale: 1.04,
        wrapperClassName: 'magnet-wrapper--emblem'
      });
    }

    if (constellationBox) {
      Magnet.attach(constellationBox, {
        padding: 76,
        magnetStrength: 3.4,
        maxOffset: 14,
        tilt: 12,
        scale: 1.03,
        wrapperClassName: 'magnet-wrapper--constellation'
      });
    }

    var metaCards = resultSection ? resultSection.querySelectorAll('.meta-card') : [];
    for (var m = 0; m < metaCards.length; m += 1) {
      Magnet.attach(metaCards[m], {
        padding: 36,
        magnetStrength: 3.6,
        maxOffset: 10,
        tilt: 10,
        scale: 1.03,
        exclusive: true,
        wrapperClassName: 'magnet-wrapper--meta'
      });
    }

    var actionButtons = [copyBtn, randomBtn, resetBtn];
    for (var i = 0; i < actionButtons.length; i += 1) {
      if (actionButtons[i]) {
        Magnet.attach(actionButtons[i], {
          padding: 68,
          magnetStrength: 2.5,
          maxOffset: 16,
          tilt: 8,
          scale: 1.03
        });
      }
    }

    var tiles = signsGrid.querySelectorAll('.sign-tile');
    for (var j = 0; j < tiles.length; j += 1) {
      var tile = tiles[j];
      tile.removeAttribute('role');
      var instance = Magnet.attach(tile, {
        padding: 26,
        magnetStrength: 4.2,
        maxOffset: 8,
        tilt: 7,
        scale: 1.02,
        exclusive: true,
        wrapperClassName: 'magnet-wrapper--block'
      });
      if (instance && instance.wrapper) {
        instance.wrapper.setAttribute('role', 'listitem');
      }
    }
  }

  function resetCopyButtonLabel() {
    if (copyFeedbackTimer) {
      clearTimeout(copyFeedbackTimer);
      copyFeedbackTimer = null;
    }
    copyBtn.textContent = 'Copiar resultado';
    if (copyLinkFeedbackTimer) {
      clearTimeout(copyLinkFeedbackTimer);
      copyLinkFeedbackTimer = null;
    }
    if (copyLinkBtn) {
      copyLinkBtn.textContent = 'Copiar link';
    }
  }

  function formatIsoDate(parsedDate) {
    if (!parsedDate) {
      return '';
    }
    return (
      String(parsedDate.year) +
      '-' +
      padTwo(parsedDate.month) +
      '-' +
      padTwo(parsedDate.day)
    );
  }

  function formatBrDate(parsedDate) {
    if (!parsedDate) {
      return '';
    }
    return (
      padTwo(parsedDate.day) +
      '/' +
      padTwo(parsedDate.month) +
      '/' +
      String(parsedDate.year)
    );
  }

  function syncUrlState(sign, parsedDate) {
    if (typeof window.history.replaceState !== 'function' || typeof window.URLSearchParams !== 'function') {
      return;
    }
    var params = new window.URLSearchParams(window.location.search);
    params.delete('data');
    params.delete('signo');

    if (parsedDate) {
      params.set('data', formatIsoDate(parsedDate));
    } else if (sign && sign.id) {
      params.set('signo', sign.id);
    }

    var query = params.toString();
    var nextUrl = window.location.pathname + (query ? '?' + query : '') + window.location.hash;
    window.history.replaceState(null, '', nextUrl);
  }

  function loadHistory() {
    try {
      var raw = window.localStorage.getItem(HISTORY_STORAGE_KEY);
      if (!raw) {
        return [];
      }
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      return [];
    }
  }

  function saveHistory(items) {
    try {
      window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(items));
    } catch (err) {
      // Ignore storage quota or privacy mode errors
    }
  }

  function recordHistory(sign, parsedDate) {
    if (!sign || !sign.id) {
      return;
    }
    var birthDateIso = formatIsoDate(parsedDate);
    var entry = {
      signId: sign.id,
      birthDate: birthDateIso,
      dateLabel: formatBrDate(parsedDate)
    };
    var items = loadHistory().filter(function (item) {
      return !(item.signId === entry.signId && (item.birthDate || '') === entry.birthDate);
    });
    items.unshift(entry);
    if (items.length > MAX_HISTORY_ITEMS) {
      items = items.slice(0, MAX_HISTORY_ITEMS);
    }
    saveHistory(items);
    renderHistoryBar();
  }

  function renderHistoryBar() {
    if (!historyBar || !historyList) {
      return;
    }
    var items = loadHistory();
    historyList.innerHTML = '';

    var renderedCount = 0;
    items.forEach(function (item) {
      var sign = zodiac.getSignById(item.signId);
      if (!sign) {
        return;
      }
      var chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'history-chip';
      chip.setAttribute('role', 'listitem');

      var symbol = document.createElement('span');
      symbol.className = 'history-chip-symbol';
      symbol.setAttribute('aria-hidden', 'true');
      symbol.textContent = sign.symbol;

      var name = document.createElement('span');
      name.textContent = sign.name;

      chip.appendChild(symbol);
      chip.appendChild(name);

      if (item.dateLabel) {
        var dateSpan = document.createElement('span');
        dateSpan.className = 'history-chip-date';
        dateSpan.textContent = item.dateLabel;
        chip.appendChild(dateSpan);
      }

      chip.addEventListener('click', function () {
        clearError();
        if (item.birthDate) {
          var parsed = zodiac.parseBirthDate(item.birthDate);
          if (parsed) {
            birthdateInput.value = item.birthDate;
            var matched = zodiac.getZodiacSign(parsed.month, parsed.day);
            if (matched) {
              renderSign(matched, {
                parsedDate: parsed,
                birthdayInfo: zodiac.getBirthdayInfo(parsed)
              });
              return;
            }
          }
        }
        birthdateInput.value = '';
        renderSign(sign);
      });

      historyList.appendChild(chip);
      renderedCount += 1;
    });

    historyBar.hidden = renderedCount === 0;
  }

  function restoreFromUrl() {
    if (typeof window.URLSearchParams !== 'function') {
      return;
    }
    var params = new window.URLSearchParams(window.location.search);
    var dataParam = params.get('data');
    if (dataParam) {
      var parsed = zodiac.parseBirthDate(dataParam);
      if (parsed) {
        var signFromDate = zodiac.getZodiacSign(parsed.month, parsed.day);
        if (signFromDate) {
          birthdateInput.value = formatIsoDate(parsed);
          renderSign(signFromDate, {
            parsedDate: parsed,
            birthdayInfo: zodiac.getBirthdayInfo(parsed),
            skipHistory: true
          });
          return;
        }
      }
    }

    var signParam = params.get('signo');
    if (signParam) {
      var sign = zodiac.getSignById(signParam);
      if (sign) {
        renderSign(sign, { skipHistory: true });
      }
    }
  }

  function buildShareText() {
    if (!currentState.sign) {
      return '';
    }
    var s = currentState.sign;
    var lines = [
      'Signo: ' + s.name + ' (' + s.dateRange + ')',
      'Elemento: ' + s.element + ' | Regente: ' + s.ruler + ' | Modalidade: ' + s.quality,
      'Afinidades: ' + s.compatibility.join(', '),
      'Traços: ' + s.traits.join(', '),
      s.description
    ];
    if (currentState.birthdayInfo) {
      lines.unshift(
        formatBirthSummaryText(
          currentState.birthdayInfo,
          currentState.birthdayInfo.age,
          currentState.birthdayInfo.daysUntilNextBirthday
        )
      );
    }
    return lines.join('\n');
  }

  function copyTextToClipboard(text, onSuccess) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).then(onSuccess, function () {
        fallbackCopy(text, onSuccess);
      });
      return;
    }
    fallbackCopy(text, onSuccess);
  }

  function fallbackCopy(text, onSuccess) {
    var textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      if (document.execCommand('copy')) {
        onSuccess();
      }
    } finally {
      document.body.removeChild(textarea);
    }
  }

  function padTwo(value) {
    return value < 10 ? '0' + value : String(value);
  }

  function pickRandomBirthDateString() {
    var currentId = currentState.sign ? currentState.sign.id : null;
    for (var attempt = 0; attempt < 25; attempt += 1) {
      var year = 1965 + Math.floor(Math.random() * 48); // 1965..2012
      var month = 1 + Math.floor(Math.random() * 12);
      var maxDays = new Date(year, month, 0).getDate();
      var day = 1 + Math.floor(Math.random() * maxDays);
      var sign = zodiac.getZodiacSign(month, day);
      if (!currentId || (sign && sign.id !== currentId)) {
        return year + '-' + padTwo(month) + '-' + padTwo(day);
      }
    }
    return '1998-08-12';
  }

  function handleRandomLookup() {
    clearError();
    var randomIso = pickRandomBirthDateString();
    birthdateInput.value = randomIso;
    var parsed = zodiac.parseBirthDate(randomIso);
    if (!parsed) {
      return;
    }
    var sign = zodiac.getZodiacSign(parsed.month, parsed.day);
    if (!sign) {
      return;
    }
    var birthdayInfo = zodiac.getBirthdayInfo(parsed);
    renderSign(sign, {
      parsedDate: parsed,
      birthdayInfo: birthdayInfo
    });
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    clearError();

    var rawValue = birthdateInput.value;
    if (!rawValue) {
      showError('Por favor, informe sua data de nascimento para continuar.');
      birthdateInput.focus();
      return;
    }

    var parsed = zodiac.parseBirthDate(rawValue);
    if (!parsed) {
      showError('Data inválida. Verifique o dia, o mês e o ano informados.');
      birthdateInput.focus();
      return;
    }

    var sign = zodiac.getZodiacSign(parsed.month, parsed.day);
    if (!sign) {
      showError('Não foi possível identificar o signo para esta data.');
      return;
    }

    var birthdayInfo = zodiac.getBirthdayInfo(parsed);
    renderSign(sign, {
      parsedDate: parsed,
      birthdayInfo: birthdayInfo
    });

    if (window.innerWidth <= 600) {
      resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  birthdateInput.addEventListener('input', function () {
    if (!formError.hidden) {
      clearError();
    }
  });

  if (formRandomBtn) {
    formRandomBtn.addEventListener('click', handleRandomLookup);
  }

  if (randomBtn) {
    randomBtn.addEventListener('click', handleRandomLookup);
  }

  signsGrid.addEventListener('click', function (event) {
    var tile = event.target.closest('.sign-tile');
    if (!tile) {
      return;
    }
    var signId = tile.getAttribute('data-sign-id');
    var sign = zodiac.getSignById(signId);
    if (!sign) {
      return;
    }

    clearError();
    renderSign(sign);
    resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  copyBtn.addEventListener('click', function () {
    var text = buildShareText();
    if (!text) {
      return;
    }
    copyTextToClipboard(text, function () {
      resetCopyButtonLabel();
      copyBtn.textContent = 'Resultado copiado!';
      showToast('Resultado copiado para a área de transferência');
      copyFeedbackTimer = setTimeout(function () {
        copyBtn.textContent = 'Copiar resultado';
        copyFeedbackTimer = null;
      }, 2200);
    });
  });

  if (copyLinkBtn) {
    copyLinkBtn.addEventListener('click', function () {
      var url = window.location.href;
      copyTextToClipboard(url, function () {
        resetCopyButtonLabel();
        copyLinkBtn.textContent = 'Link copiado!';
        showToast('Link compartilhável copiado');
        copyLinkFeedbackTimer = setTimeout(function () {
          copyLinkBtn.textContent = 'Copiar link';
          copyLinkFeedbackTimer = null;
        }, 2200);
      });
    });
  }

  if (historyClearBtn) {
    historyClearBtn.addEventListener('click', function () {
      saveHistory([]);
      renderHistoryBar();
      showToast('Histórico de consultas limpo');
    });
  }

  resetBtn.addEventListener('click', function () {
    form.reset();
    clearError();
    clearTraitMagnets();
    resultTraits.innerHTML = '';
    if (summaryAnimFrame) {
      window.cancelAnimationFrame(summaryAnimFrame);
      summaryAnimFrame = null;
    }
    resultSection.hidden = true;
    resultSection.classList.remove('is-revealing');
    currentState.sign = null;
    currentState.birthdayInfo = null;
    currentState.parsedDate = null;
    syncUrlState(null, null);
    document.body.removeAttribute('data-element');
    if (auroraController) {
      auroraController.setPalette('default');
    }
    setActiveExplorerTile('');
    setActiveBackgroundConstellation('');
    resetCopyButtonLabel();
    birthdateInput.focus();
  });

  function showCompatError(message) {
    if (!compatError) {
      return;
    }
    compatError.textContent = message;
    compatError.hidden = false;
  }

  function clearCompatError() {
    if (!compatError) {
      return;
    }
    compatError.textContent = '';
    compatError.hidden = true;
  }

  function populateCompatSelect(selectEl, defaultSignId) {
    if (!selectEl) {
      return;
    }
    selectEl.innerHTML = '';
    zodiac.ZODIAC_SIGNS.forEach(function (sign) {
      var option = document.createElement('option');
      option.value = sign.id;
      option.textContent = sign.symbol + ' ' + sign.name + ' (' + sign.element + ')';
      selectEl.appendChild(option);
    });
    if (defaultSignId) {
      selectEl.value = defaultSignId;
    }
  }

  function renderCompatibility(signIdA, signIdB) {
    var comparison = zodiac.compareSigns(signIdA, signIdB);
    if (!comparison || !compatResult) {
      showCompatError('Selecione dois signos válidos para comparar.');
      return;
    }

    clearCompatError();
    compatSymbolA.textContent = comparison.signA.symbol;
    compatNameA.textContent = comparison.signA.name;
    compatElementA.textContent = comparison.signA.element + ' • ' + comparison.signA.quality;

    compatSymbolB.textContent = comparison.signB.symbol;
    compatNameB.textContent = comparison.signB.name;
    compatElementB.textContent = comparison.signB.element + ' • ' + comparison.signB.quality;

    compatScoreValue.textContent = comparison.score + '%';
    compatScoreLevel.textContent = comparison.level;
    compatMeterFill.style.width = comparison.score + '%';
    compatSummary.textContent = comparison.summary;

    compatHighlights.innerHTML = '';
    comparison.highlights.forEach(function (item) {
      var card = document.createElement('div');
      card.className = 'compat-highlight-card';

      var label = document.createElement('span');
      label.className = 'compat-highlight-label';
      label.textContent = item.label;

      var value = document.createElement('strong');
      value.className = 'compat-highlight-value';
      value.textContent = item.value;

      card.appendChild(label);
      card.appendChild(value);
      compatHighlights.appendChild(card);
    });

    compatResult.hidden = false;
  }

  function syncDateInputToSelect(dateInput, selectEl, label) {
    if (!dateInput || !selectEl) {
      return;
    }
    dateInput.addEventListener('change', function () {
      clearCompatError();
      if (!dateInput.value) {
        return;
      }
      var parsed = zodiac.parseBirthDate(dateInput.value);
      if (!parsed) {
        showCompatError('Data inválida para ' + label + '.');
        return;
      }
      var sign = zodiac.getZodiacSign(parsed.month, parsed.day);
      if (sign) {
        selectEl.value = sign.id;
      }
    });
  }

  function initCompatibilityComparator() {
    if (!compatForm || !compatSignA || !compatSignB) {
      return;
    }

    populateCompatSelect(compatSignA, 'aries');
    populateCompatSelect(compatSignB, 'leao');

    syncDateInputToSelect(compatDateA, compatSignA, 'Pessoa 1');
    syncDateInputToSelect(compatDateB, compatSignB, 'Pessoa 2');

    compatForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (compatDateA && compatDateA.value) {
        var parsedA = zodiac.parseBirthDate(compatDateA.value);
        if (!parsedA) {
          showCompatError('Data inválida para Pessoa 1.');
          return;
        }
        var signA = zodiac.getZodiacSign(parsedA.month, parsedA.day);
        if (signA) {
          compatSignA.value = signA.id;
        }
      }
      if (compatDateB && compatDateB.value) {
        var parsedB = zodiac.parseBirthDate(compatDateB.value);
        if (!parsedB) {
          showCompatError('Data inválida para Pessoa 2.');
          return;
        }
        var signB = zodiac.getZodiacSign(parsedB.month, parsedB.day);
        if (signB) {
          compatSignB.value = signB.id;
        }
      }
      renderCompatibility(compatSignA.value, compatSignB.value);
    });

    if (compatSwapBtn) {
      compatSwapBtn.addEventListener('click', function () {
        var tempSign = compatSignA.value;
        compatSignA.value = compatSignB.value;
        compatSignB.value = tempSign;

        if (compatDateA && compatDateB) {
          var tempDate = compatDateA.value;
          compatDateA.value = compatDateB.value;
          compatDateB.value = tempDate;
        }
        if (compatResult && !compatResult.hidden) {
          renderCompatibility(compatSignA.value, compatSignB.value);
        }
      });
    }

    if (compatRandomBtn) {
      compatRandomBtn.addEventListener('click', function () {
        var signs = zodiac.ZODIAC_SIGNS;
        var idxA = Math.floor(Math.random() * signs.length);
        var idxB = Math.floor(Math.random() * signs.length);
        compatSignA.value = signs[idxA].id;
        compatSignB.value = signs[idxB].id;
        if (compatDateA) {
          compatDateA.value = '';
        }
        if (compatDateB) {
          compatDateB.value = '';
        }
        renderCompatibility(compatSignA.value, compatSignB.value);
      });
    }
  }

  initEcoModeToggle();
  auroraController = initAuroraBlur();
  cosmosController = initCosmosCanvas();
  buildBackgroundConstellations();
  initCardSpotlight();
  buildExplorerGrid();
  initElementFilters();
  renderHistoryBar();
  restoreFromUrl();
  initCompatibilityComparator();
  initMagnets();
  applyEcoMode(isEcoMode, false);
})();
