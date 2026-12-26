(function (root) {
  'use strict';

  var MAX_BANDS = 6;

  var ELEMENT_PALETTES = {
    default: {
      backgroundColor: '#060914',
      bands: [
        { color: '#3b82f6', speed: 0.24, intensity: 0.58 },
        { color: '#6366f1', speed: 0.19, intensity: 0.62 },
        { color: '#14b8a6', speed: 0.28, intensity: 0.50 },
        { color: '#e2b764', speed: 0.16, intensity: 0.42 },
        { color: '#8b5cf6', speed: 0.22, intensity: 0.46 },
        { color: '#0ea5e9', speed: 0.26, intensity: 0.36 }
      ]
    },
    fogo: {
      backgroundColor: '#090611',
      bands: [
        { color: '#f97316', speed: 0.30, intensity: 0.68 },
        { color: '#fb923c', speed: 0.24, intensity: 0.56 },
        { color: '#ef4444', speed: 0.20, intensity: 0.48 },
        { color: '#facc15', speed: 0.27, intensity: 0.44 },
        { color: '#ec4899', speed: 0.18, intensity: 0.38 },
        { color: '#ea580c', speed: 0.25, intensity: 0.42 }
      ]
    },
    terra: {
      backgroundColor: '#050c10',
      bands: [
        { color: '#10b981', speed: 0.22, intensity: 0.64 },
        { color: '#34d399', speed: 0.18, intensity: 0.54 },
        { color: '#0d9488', speed: 0.25, intensity: 0.52 },
        { color: '#eab308', speed: 0.15, intensity: 0.36 },
        { color: '#22c55e', speed: 0.21, intensity: 0.42 },
        { color: '#06b6d4', speed: 0.17, intensity: 0.34 }
      ]
    },
    ar: {
      backgroundColor: '#050a16',
      bands: [
        { color: '#38bdf8', speed: 0.29, intensity: 0.64 },
        { color: '#818cf8', speed: 0.23, intensity: 0.58 },
        { color: '#0ea5e9', speed: 0.32, intensity: 0.50 },
        { color: '#bae6fd', speed: 0.20, intensity: 0.36 },
        { color: '#6366f1', speed: 0.25, intensity: 0.46 },
        { color: '#22d3ee', speed: 0.27, intensity: 0.42 }
      ]
    },
    agua: {
      backgroundColor: '#060816',
      bands: [
        { color: '#818cf8', speed: 0.22, intensity: 0.64 },
        { color: '#22d3ee', speed: 0.26, intensity: 0.56 },
        { color: '#a855f7', speed: 0.19, intensity: 0.52 },
        { color: '#06b6d4', speed: 0.24, intensity: 0.46 },
        { color: '#4f46e5', speed: 0.17, intensity: 0.44 },
        { color: '#38bdf8', speed: 0.21, intensity: 0.38 }
      ]
    }
  };

  function hexToRgb(hex) {
    if (Array.isArray(hex) && hex.length >= 3) {
      return [hex[0], hex[1], hex[2]];
    }
    if (typeof hex !== 'string') {
      return [0.04, 0.06, 0.12];
    }
    var cleaned = hex.replace('#', '').trim();
    if (cleaned.length === 3) {
      cleaned =
        cleaned[0] + cleaned[0] +
        cleaned[1] + cleaned[1] +
        cleaned[2] + cleaned[2];
    }
    if (cleaned.length !== 6) {
      return [0.04, 0.06, 0.12];
    }
    var num = parseInt(cleaned, 16);
    if (Number.isNaN(num)) {
      return [0.04, 0.06, 0.12];
    }
    return [
      ((num >> 16) & 255) / 255,
      ((num >> 8) & 255) / 255,
      (num & 255) / 255
    ];
  }

  function normalizeBands(bands) {
    var source = Array.isArray(bands) && bands.length > 0
      ? bands
      : ELEMENT_PALETTES.default.bands;
    var out = [];
    for (var i = 0; i < MAX_BANDS; i += 1) {
      var b = source[i];
      if (b) {
        out.push({
          rgb: hexToRgb(b.color),
          speed: typeof b.speed === 'number' ? b.speed : 0.22,
          intensity: typeof b.intensity === 'number' ? b.intensity : 0.5
        });
      } else {
        out.push({
          rgb: [0, 0, 0],
          speed: 0.2,
          intensity: 0
        });
      }
    }
    return out;
  }

  var VERTEX_SHADER = [
    'attribute vec2 a_position;',
    'varying vec2 v_uv;',
    'void main() {',
    '  v_uv = a_position * 0.5 + 0.5;',
    '  gl_Position = vec4(a_position, 0.0, 1.0);',
    '}'
  ].join('\n');

  var FRAGMENT_SHADER = [
    'precision highp float;',
    'varying vec2 v_uv;',
    'uniform vec2 u_resolution;',
    'uniform float u_time;',
    'uniform vec3 u_bgColor;',
    'uniform vec3 u_bandColors[6];',
    'uniform float u_bandSpeeds[6];',
    'uniform float u_bandIntensities[6];',
    'uniform float u_curtains;',
    'uniform float u_grain;',
    'uniform float u_opacity;',
    'uniform vec2 u_cursor;',
    'uniform vec2 u_cursorVel;',
    'uniform float u_cursorActive;',
    'uniform float u_cursorGlow;',
    'uniform float u_cursorWarp;',
    'uniform float u_cursorRadius;',
    '',
    'float hash(vec2 p) {',
    '  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);',
    '}',
    '',
    'float noise(vec2 p) {',
    '  vec2 i = floor(p);',
    '  vec2 f = fract(p);',
    '  vec2 u = f * f * (3.0 - 2.0 * f);',
    '  return mix(',
    '    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),',
    '    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),',
    '    u.y',
    '  );',
    '}',
    '',
    'float fbm(vec2 p) {',
    '  float v = 0.0;',
    '  float a = 0.5;',
    '  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);',
    '  for (int i = 0; i < 3; i++) {',
    '    v += a * noise(p);',
    '    p = rot * p * 2.02;',
    '    a *= 0.5;',
    '  }',
    '  return v;',
    '}',
    '',
    'void main() {',
    '  vec2 uv = v_uv;',
    '  float aspect = u_resolution.x / max(u_resolution.y, 1.0);',
    '',
    '  // Aspect-corrected cursor distance and smooth stirring warp',
    '  vec2 delta = (uv - u_cursor) * vec2(aspect, 1.0);',
    '  float dist = length(delta);',
    '  float radius = max(u_cursorRadius, 0.05);',
    '  float influence = exp(-(dist * dist) / (2.0 * radius * radius)) * u_cursorActive;',
    '',
    '  vec2 warp = vec2(0.0);',
    '  warp -= u_cursorVel * influence * u_cursorWarp * 0.65;',
    '  warp += delta * influence * u_cursorWarp * 0.12;',
    '  vec2 p = uv + warp;',
    '',
    '  // Subtle atmospheric flow',
    '  float flow = fbm(vec2(p.x * 2.1 + u_time * 0.05, p.y * 1.6 - u_time * 0.03));',
    '',
    '  // Deep sky base with soft vertical gradient',
    '  vec3 skyTop = u_bgColor * 1.25 + vec3(0.015, 0.02, 0.045);',
    '  vec3 skyBottom = u_bgColor * 0.85;',
    '  vec3 col = mix(skyBottom, skyTop, smoothstep(0.0, 1.0, uv.y));',
    '',
    '  vec3 aurora = vec3(0.0);',
    '  float totalGlow = 0.0;',
    '',
    '  for (int i = 0; i < 6; i++) {',
    '    float fi = float(i);',
    '    float intensity = u_bandIntensities[i];',
    '    if (intensity <= 0.001) continue;',
    '',
    '    float speed = u_bandSpeeds[i];',
    '    float phase = fi * 1.37 + 0.45;',
    '    float yBase = 0.24 + fi * 0.115;',
    '    float freq = 1.6 + mod(fi, 3.0) * 0.55;',
    '',
    '    float ribbon =',
    '      yBase',
    '      + sin(p.x * freq * 3.14159 + u_time * speed + phase) * 0.105',
    '      + sin(p.x * freq * 5.2 - u_time * speed * 0.72 + phase * 1.6) * 0.052',
    '      + (flow - 0.5) * 0.16;',
    '',
    '    // Asymmetric soft blur: tighter lower edge, dreamier upward bloom',
    '    float dy = p.y - ribbon;',
    '    float spread = dy > 0.0 ? (0.19 + mod(fi, 2.0) * 0.045) : (0.13 + mod(fi, 2.0) * 0.03);',
    '    float bandMask = exp(-(dy * dy) / (2.0 * spread * spread));',
    '',
    '    // Horizontal breathing envelope',
    '    float xDrift = 0.5 + 0.36 * sin(u_time * speed * 0.45 + fi * 2.1);',
    '    float dx = (p.x - xDrift);',
    '    float xMask = 0.45 + 0.55 * exp(-(dx * dx) / 0.42);',
    '',
    '    // Fine vertical aurora curtains shimmering inside the ribbon',
    '    float ray1 = sin(p.x * 26.0 + flow * 5.5 + u_time * (speed * 1.4) + fi * 2.0);',
    '    float ray2 = sin(p.x * 49.0 - flow * 4.2 - u_time * (speed * 0.9) + fi * 3.7);',
    '    float curtainPattern = 0.5 + 0.5 * (ray1 * 0.62 + ray2 * 0.38);',
    '    float curtainBoost = mix(1.0, 0.72 + 0.58 * pow(curtainPattern, 1.35), u_curtains);',
    '',
    '    float weight = bandMask * xMask * curtainBoost * intensity;',
    '    aurora += u_bandColors[i] * weight;',
    '    totalGlow += weight;',
    '  }',
    '',
    '  // Interactive cursor glow swell',
    '  vec3 cursorTint = (u_bandColors[0] + u_bandColors[1] + u_bandColors[2]) / 3.0;',
    '  float swell = influence * u_cursorGlow;',
    '  aurora += aurora * swell * 0.55 + cursorTint * swell * 0.24;',
    '',
    '  // Soft filmic compression so aurora stays luminous without clipping content',
    '  aurora = aurora / (1.0 + aurora * 0.68);',
    '  col += aurora * (0.64 * u_opacity);',
    '',
    '  // Subtle vignette to frame the central interface cleanly',
    '  vec2 vigUv = uv - 0.5;',
    '  float vignette = 1.0 - dot(vigUv, vigUv) * 0.42;',
    '  col *= clamp(vignette, 0.72, 1.0);',
    '',
    '  // Atmospheric film grain (eliminates gradient banding)',
    '  if (u_grain > 0.0001) {',
    '    float g = hash(gl_FragCoord.xy + fract(u_time * 17.3) * 100.0) - 0.5;',
    '    col += g * u_grain;',
    '  }',
    '',
    '  gl_FragColor = vec4(max(col, 0.0), 1.0);',
    '}'
  ].join('\n');

  function compileShader(gl, type, source) {
    var shader = gl.createShader(type);
    if (!shader) {
      return null;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  function createProgram(gl) {
    var vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    var fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      return null;
    }
    var program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return null;
    }
    return program;
  }

  function createAuroraBlur(canvas, options) {
    if (!canvas) {
      return null;
    }

    var opts = options || {};
    var prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var initialPalette =
      (opts.palette && ELEMENT_PALETTES[opts.palette]) || ELEMENT_PALETTES.default;

    var config = {
      curtains: opts.curtains !== undefined ? opts.curtains : 0.38,
      grain: opts.grain !== undefined ? opts.grain : 0.032,
      opacity: opts.opacity !== undefined ? opts.opacity : 1,
      cursorInteraction:
        opts.cursorInteraction !== undefined ? Boolean(opts.cursorInteraction) : true,
      cursorGlow: opts.cursorGlow !== undefined ? opts.cursorGlow : 0.5,
      cursorWarp: opts.cursorWarp !== undefined ? opts.cursorWarp : 0.45,
      cursorRadius: opts.cursorRadius !== undefined ? opts.cursorRadius : 0.32,
      paused: Boolean(opts.paused) || prefersReducedMotion
    };

    var currentBg = hexToRgb(opts.backgroundColor || initialPalette.backgroundColor);
    var targetBg = currentBg.slice();
    var currentBands = normalizeBands(opts.bands || initialPalette.bands);
    var targetBands = normalizeBands(opts.bands || initialPalette.bands);

    // Try WebGL first, fall back to smooth Canvas 2D blurred ribbons
    var gl = null;
    var program = null;
    var uniforms = null;
    var ctx2d = null;

    try {
      gl =
        canvas.getContext('webgl', {
          alpha: false,
          antialias: false,
          depth: false,
          stencil: false,
          powerPreference: 'low-power'
        }) ||
        canvas.getContext('experimental-webgl');
      if (gl) {
        program = createProgram(gl);
        if (!program) {
          gl = null;
        }
      }
    } catch (e) {
      gl = null;
    }

    var buffer = null;
    if (gl && program) {
      gl.useProgram(program);
      buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
        gl.STATIC_DRAW
      );
      var posLoc = gl.getAttribLocation(program, 'a_position');
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

      uniforms = {
        resolution: gl.getUniformLocation(program, 'u_resolution'),
        time: gl.getUniformLocation(program, 'u_time'),
        bgColor: gl.getUniformLocation(program, 'u_bgColor'),
        bandColors: gl.getUniformLocation(program, 'u_bandColors'),
        bandSpeeds: gl.getUniformLocation(program, 'u_bandSpeeds'),
        bandIntensities: gl.getUniformLocation(program, 'u_bandIntensities'),
        curtains: gl.getUniformLocation(program, 'u_curtains'),
        grain: gl.getUniformLocation(program, 'u_grain'),
        opacity: gl.getUniformLocation(program, 'u_opacity'),
        cursor: gl.getUniformLocation(program, 'u_cursor'),
        cursorVel: gl.getUniformLocation(program, 'u_cursorVel'),
        cursorActive: gl.getUniformLocation(program, 'u_cursorActive'),
        cursorGlow: gl.getUniformLocation(program, 'u_cursorGlow'),
        cursorWarp: gl.getUniformLocation(program, 'u_cursorWarp'),
        cursorRadius: gl.getUniformLocation(program, 'u_cursorRadius')
      };
    } else {
      ctx2d = canvas.getContext('2d');
    }

    var colorBuffer = new Float32Array(MAX_BANDS * 3);
    var speedBuffer = new Float32Array(MAX_BANDS);
    var intensityBuffer = new Float32Array(MAX_BANDS);

    var width = 1;
    var height = 1;
    var renderScale = gl ? 0.72 : 0.5;
    var time = 4.2;
    var lastTime = 0;
    var raf = 0;
    var destroyed = false;

    var cursor = {
      tx: 0.5,
      ty: 0.6,
      x: 0.5,
      y: 0.6,
      vx: 0,
      vy: 0,
      targetActive: 0,
      active: 0
    };

    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      var cssW = window.innerWidth || 1024;
      var cssH = window.innerHeight || 768;
      width = Math.max(1, Math.floor(cssW * dpr * renderScale));
      height = Math.max(1, Math.floor(cssH * dpr * renderScale));
      canvas.width = width;
      canvas.height = height;
      canvas.style.width = cssW + 'px';
      canvas.style.height = cssH + 'px';
      if (gl) {
        gl.viewport(0, 0, width, height);
      }
      if (config.paused) {
        render();
      }
    }

    function lerpState(dt) {
      var k = 1 - Math.exp(-dt * 2.8);
      var needsMore = false;

      for (var c = 0; c < 3; c += 1) {
        var dBg = targetBg[c] - currentBg[c];
        currentBg[c] += dBg * k;
        if (Math.abs(dBg) > 0.002) {
          needsMore = true;
        }
      }

      for (var i = 0; i < MAX_BANDS; i += 1) {
        var cb = currentBands[i];
        var tb = targetBands[i];
        for (var ch = 0; ch < 3; ch += 1) {
          var dCol = tb.rgb[ch] - cb.rgb[ch];
          cb.rgb[ch] += dCol * k;
          if (Math.abs(dCol) > 0.002) {
            needsMore = true;
          }
        }
        var dSpd = tb.speed - cb.speed;
        cb.speed += dSpd * k;
        var dInt = tb.intensity - cb.intensity;
        cb.intensity += dInt * k;
        if (Math.abs(dInt) > 0.002) {
          needsMore = true;
        }
      }

      var ck = 1 - Math.exp(-dt * 8.0);
      var prevX = cursor.x;
      var prevY = cursor.y;
      cursor.x += (cursor.tx - cursor.x) * ck;
      cursor.y += (cursor.ty - cursor.y) * ck;
      cursor.vx = cursor.vx * 0.86 + (cursor.x - prevX) * 6.5;
      cursor.vy = cursor.vy * 0.86 + (cursor.y - prevY) * 6.5;
      cursor.active += (cursor.targetActive - cursor.active) * (1 - Math.exp(-dt * 4.5));

      return needsMore;
    }

    function renderWebGL() {
      for (var i = 0; i < MAX_BANDS; i += 1) {
        var b = currentBands[i];
        colorBuffer[i * 3] = b.rgb[0];
        colorBuffer[i * 3 + 1] = b.rgb[1];
        colorBuffer[i * 3 + 2] = b.rgb[2];
        speedBuffer[i] = b.speed;
        intensityBuffer[i] = b.intensity;
      }

      gl.useProgram(program);
      gl.uniform2f(uniforms.resolution, width, height);
      gl.uniform1f(uniforms.time, time);
      gl.uniform3f(uniforms.bgColor, currentBg[0], currentBg[1], currentBg[2]);
      gl.uniform3fv(uniforms.bandColors, colorBuffer);
      gl.uniform1fv(uniforms.bandSpeeds, speedBuffer);
      gl.uniform1fv(uniforms.bandIntensities, intensityBuffer);
      gl.uniform1f(uniforms.curtains, config.curtains);
      gl.uniform1f(uniforms.grain, config.grain);
      gl.uniform1f(uniforms.opacity, config.opacity);
      gl.uniform2f(uniforms.cursor, cursor.x, cursor.y);
      gl.uniform2f(uniforms.cursorVel, cursor.vx, cursor.vy);
      gl.uniform1f(uniforms.cursorActive, config.cursorInteraction ? cursor.active : 0);
      gl.uniform1f(uniforms.cursorGlow, config.cursorGlow);
      gl.uniform1f(uniforms.cursorWarp, config.cursorWarp);
      gl.uniform1f(uniforms.cursorRadius, config.cursorRadius);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }

    function renderCanvas2D() {
      if (!ctx2d) {
        return;
      }
      var bgR = Math.round(currentBg[0] * 255);
      var bgG = Math.round(currentBg[1] * 255);
      var bgB = Math.round(currentBg[2] * 255);
      ctx2d.globalCompositeOperation = 'source-over';
      ctx2d.fillStyle = 'rgb(' + bgR + ',' + bgG + ',' + bgB + ')';
      ctx2d.fillRect(0, 0, width, height);

      ctx2d.globalCompositeOperation = 'screen';
      for (var i = 0; i < MAX_BANDS; i += 1) {
        var b = currentBands[i];
        if (b.intensity <= 0.01) {
          continue;
        }
        var r = Math.round(b.rgb[0] * 255);
        var g = Math.round(b.rgb[1] * 255);
        var bl = Math.round(b.rgb[2] * 255);
        var cx = width * (0.5 + 0.32 * Math.sin(time * b.speed * 0.6 + i * 1.4));
        var cy = height * (0.22 + i * 0.12 + 0.08 * Math.cos(time * b.speed * 0.5 + i));
        var rad = Math.max(width, height) * (0.34 + (i % 2) * 0.09);
        var grad = ctx2d.createRadialGradient(cx, cy, 0, cx, cy, rad);
        var alpha = (b.intensity * 0.36 * config.opacity).toFixed(3);
        grad.addColorStop(0, 'rgba(' + r + ',' + g + ',' + bl + ',' + alpha + ')');
        grad.addColorStop(1, 'rgba(' + r + ',' + g + ',' + bl + ',0)');
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(0, 0, width, height);
      }
      ctx2d.globalCompositeOperation = 'source-over';
    }

    function render() {
      if (gl) {
        renderWebGL();
      } else {
        renderCanvas2D();
      }
    }

    function tick(now) {
      raf = 0;
      if (destroyed) {
        return;
      }
      var dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60;
      lastTime = now;

      if (!config.paused) {
        time += dt;
      }
      var transitioning = lerpState(dt);
      render();

      if (!config.paused || transitioning) {
        raf = window.requestAnimationFrame(tick);
      } else {
        lastTime = 0;
      }
    }

    function wake() {
      if (!raf && !destroyed && document.visibilityState !== 'hidden') {
        raf = window.requestAnimationFrame(tick);
      }
    }

    function onPointerMove(event) {
      if (!config.cursorInteraction || event.pointerType === 'touch') {
        return;
      }
      var w = window.innerWidth || 1;
      var h = window.innerHeight || 1;
      cursor.tx = Math.max(0, Math.min(1, event.clientX / w));
      cursor.ty = Math.max(0, Math.min(1, 1 - event.clientY / h));
      cursor.targetActive = 1;
      if (config.paused) {
        wake();
      }
    }

    function onPointerLeave() {
      cursor.targetActive = 0;
    }

    function onVisibilityChange() {
      if (document.visibilityState === 'hidden') {
        if (raf) {
          window.cancelAnimationFrame(raf);
          raf = 0;
          lastTime = 0;
        }
      } else if (!config.paused) {
        wake();
      }
    }

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('blur', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibilityChange);

    if (config.paused) {
      render();
    } else {
      wake();
    }

    return {
      backend: gl ? 'webgl' : 'canvas2d',
      setPalette: function (paletteKeyOrConfig) {
        var palette =
          typeof paletteKeyOrConfig === 'string'
            ? ELEMENT_PALETTES[paletteKeyOrConfig] || ELEMENT_PALETTES.default
            : paletteKeyOrConfig;
        if (!palette) {
          return;
        }
        if (palette.backgroundColor) {
          targetBg = hexToRgb(palette.backgroundColor);
        }
        if (palette.bands) {
          targetBands = normalizeBands(palette.bands);
        }
        wake();
      },
      update: function (nextOpts) {
        if (!nextOpts) {
          return;
        }
        if (nextOpts.curtains !== undefined) config.curtains = nextOpts.curtains;
        if (nextOpts.grain !== undefined) config.grain = nextOpts.grain;
        if (nextOpts.opacity !== undefined) config.opacity = nextOpts.opacity;
        if (nextOpts.cursorInteraction !== undefined) {
          config.cursorInteraction = Boolean(nextOpts.cursorInteraction);
        }
        if (nextOpts.cursorGlow !== undefined) config.cursorGlow = nextOpts.cursorGlow;
        if (nextOpts.cursorWarp !== undefined) config.cursorWarp = nextOpts.cursorWarp;
        if (nextOpts.cursorRadius !== undefined) config.cursorRadius = nextOpts.cursorRadius;
        if (nextOpts.paused !== undefined) config.paused = Boolean(nextOpts.paused);
        if (nextOpts.backgroundColor !== undefined) {
          targetBg = hexToRgb(nextOpts.backgroundColor);
        }
        if (nextOpts.bands !== undefined) {
          targetBands = normalizeBands(nextOpts.bands);
        }
        wake();
      },
      destroy: function () {
        destroyed = true;
        if (raf) {
          window.cancelAnimationFrame(raf);
          raf = 0;
        }
        window.removeEventListener('resize', resize);
        window.removeEventListener('pointermove', onPointerMove);
        document.documentElement.removeEventListener('pointerleave', onPointerLeave);
        window.removeEventListener('blur', onPointerLeave);
        document.removeEventListener('visibilitychange', onVisibilityChange);
        if (gl) {
          if (buffer) gl.deleteBuffer(buffer);
          if (program) gl.deleteProgram(program);
        }
      }
    };
  }

  var api = {
    ELEMENT_PALETTES: ELEMENT_PALETTES,
    create: createAuroraBlur
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.AuroraBlur = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
