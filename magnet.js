(function (root) {
  'use strict';

  var DEFAULT_SPRING = { stiffness: 170, damping: 16, mass: 1 };

  function smoothstep(edge0, edge1, value) {
    if (edge1 === edge0) {
      return value < edge0 ? 0 : 1;
    }
    var t = Math.min(1, Math.max(0, (value - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  }

  var registry = new Set();
  var field = { pointer: null, owner: null };
  var detachGlobal = null;

  function reach(rect, pointer) {
    var dx = pointer.x - (rect.left + rect.width / 2);
    var dy = pointer.y - (rect.top + rect.height / 2);
    var outside = Math.hypot(
      Math.max(0, Math.abs(dx) - rect.width / 2),
      Math.max(0, Math.abs(dy) - rect.height / 2)
    );
    return { dx: dx, dy: dy, outside: outside };
  }

  function isVisibleRect(rect) {
    return rect.width > 0 && rect.height > 0;
  }

  function arbitrate() {
    var winner = null;
    var nearest = Infinity;
    var closest = Infinity;

    registry.forEach(function (entry) {
      var s = entry.settings;
      var near = null;
      if (field.pointer && !s.disabled && !entry.reduce) {
        var rect = entry.wrapper.getBoundingClientRect();
        if (isVisibleRect(rect)) {
          near = reach(rect, field.pointer);
          if (near.outside > s.padding) {
            near = null;
          }
        }
      }
      if (!s.exclusive) {
        if (near || entry.active) {
          entry.wake();
        }
        return;
      }
      if (!near) {
        return;
      }
      var center = Math.hypot(near.dx, near.dy);
      if (near.outside < nearest || (near.outside === nearest && center < closest)) {
        winner = entry;
        nearest = near.outside;
        closest = center;
      }
    });

    var previous = field.owner;
    field.owner = winner;
    if (previous && previous !== winner) {
      previous.wake();
    }
    if (winner) {
      winner.wake();
    }
  }

  function attachGlobal() {
    function onPointerMove(event) {
      if (event.pointerType === 'touch') {
        return;
      }
      field.pointer = { x: event.clientX, y: event.clientY };
      arbitrate();
    }

    function onLeave() {
      field.pointer = null;
      arbitrate();
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', arbitrate, { passive: true, capture: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    window.addEventListener('blur', onLeave);

    return function () {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', arbitrate, { capture: true });
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('blur', onLeave);
    };
  }

  function normalizeOptions(options) {
    var opts = options || {};
    var spring = opts.spring || {};
    return {
      padding: Math.max(0, opts.padding !== undefined ? opts.padding : 100),
      disabled: Boolean(opts.disabled),
      strength: Math.max(0.1, opts.magnetStrength !== undefined ? opts.magnetStrength : 2),
      maxOffset: opts.maxOffset,
      exclusive: opts.exclusive !== undefined ? Boolean(opts.exclusive) : true,
      axis: opts.axis || 'both',
      tilt: opts.tilt !== undefined ? opts.tilt : 0,
      scale: opts.scale !== undefined ? opts.scale : 1,
      stiffness: Math.max(1, spring.stiffness !== undefined ? spring.stiffness : DEFAULT_SPRING.stiffness),
      damping: Math.max(0, spring.damping !== undefined ? spring.damping : DEFAULT_SPRING.damping),
      mass: Math.max(0.01, spring.mass !== undefined ? spring.mass : DEFAULT_SPRING.mass),
      onActiveChange: typeof opts.onActiveChange === 'function' ? opts.onActiveChange : null,
      wrapperClassName: opts.wrapperClassName || '',
      innerClassName: opts.innerClassName || ''
    };
  }

  /**
   * Attaches the React Bits Magnet spring physics to a DOM element.
   * Wraps `targetEl` inside a stationary wrapper + moving inner container
   * unless `options.wrapper` and `options.inner` are explicitly supplied.
   */
  function createMagnet(targetEl, options) {
    var opts = options || {};
    var settings = normalizeOptions(opts);
    var wrapper = opts.wrapper || null;
    var inner = opts.inner || null;
    var createdWrapper = false;

    if (!wrapper || !inner) {
      if (!targetEl || !targetEl.parentNode) {
        return null;
      }
      wrapper = document.createElement('div');
      wrapper.className = ('magnet-wrapper ' + settings.wrapperClassName).trim();

      inner = document.createElement('div');
      inner.className = ('magnet-inner ' + settings.innerClassName).trim();

      targetEl.parentNode.insertBefore(wrapper, targetEl);
      inner.appendChild(targetEl);
      wrapper.appendChild(inner);
      createdWrapper = true;
    }

    var reduce =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var current = { x: 0, y: 0, tiltX: 0, tiltY: 0, scale: 1 };
    var velocity = { x: 0, y: 0, tiltX: 0, tiltY: 0, scale: 0 };
    var keys = ['x', 'y', 'tiltX', 'tiltY', 'scale'];
    var active = false;
    var raf = 0;
    var last = 0;

    function solve(target, dt) {
      var s = entry.settings;
      var resting = true;
      for (var i = 0; i < keys.length; i += 1) {
        var key = keys[i];
        var force = s.stiffness * (target[key] - current[key]) - s.damping * velocity[key];
        velocity[key] += (force / s.mass) * dt;
        current[key] += velocity[key] * dt;
        var epsilon = key === 'scale' ? 0.001 : 0.05;
        if (Math.abs(target[key] - current[key]) > epsilon || Math.abs(velocity[key]) > epsilon) {
          resting = false;
        }
      }
      return resting;
    }

    function measure() {
      var s = entry.settings;
      var target = { x: 0, y: 0, tiltX: 0, tiltY: 0, scale: 1 };
      if (s.disabled || reduce || !field.pointer) {
        return { target: target, engaged: false };
      }
      if (s.exclusive && field.owner !== entry) {
        return { target: target, engaged: false };
      }
      var rect = wrapper.getBoundingClientRect();
      if (!isVisibleRect(rect)) {
        return { target: target, engaged: false };
      }
      var dist = reach(rect, field.pointer);
      if (dist.outside > s.padding) {
        return { target: target, engaged: false };
      }

      var pull = s.padding > 0 ? 1 - smoothstep(s.padding * 0.5, s.padding, dist.outside) : 1;
      var x = s.axis === 'y' ? 0 : (dist.dx / s.strength) * pull;
      var y = s.axis === 'x' ? 0 : (dist.dy / s.strength) * pull;

      if (s.maxOffset !== undefined && s.maxOffset !== null) {
        var length = Math.hypot(x, y);
        if (length > s.maxOffset && length > 0) {
          x *= s.maxOffset / length;
          y *= s.maxOffset / length;
        }
      }

      var nx = Math.max(-1, Math.min(1, dist.dx / Math.max(rect.width / 2, 1)));
      var ny = Math.max(-1, Math.min(1, dist.dy / Math.max(rect.height / 2, 1)));
      target.x = x;
      target.y = y;
      target.tiltX = -ny * s.tilt * pull;
      target.tiltY = nx * s.tilt * pull;
      target.scale = 1 + (s.scale - 1) * pull;
      return { target: target, engaged: true };
    }

    function apply() {
      var turned = Math.abs(current.tiltX) > 0.01 || Math.abs(current.tiltY) > 0.01;
      var transform =
        'translate3d(' +
        current.x.toFixed(2) +
        'px, ' +
        current.y.toFixed(2) +
        'px, 0)';
      if (turned) {
        transform +=
          ' perspective(800px) rotateX(' +
          current.tiltX.toFixed(2) +
          'deg) rotateY(' +
          current.tiltY.toFixed(2) +
          'deg)';
      }
      if (Math.abs(current.scale - 1) > 0.0005) {
        transform += ' scale(' + current.scale.toFixed(4) + ')';
      }
      inner.style.transform = transform;
    }

    function frame(now) {
      raf = 0;
      var dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
      last = now;
      var measured = measure();
      var target = measured.target;
      var engaged = measured.engaged;

      if (engaged !== active) {
        active = engaged;
        entry.active = engaged;
        if (engaged) {
          wrapper.setAttribute('data-magnet-active', '');
        } else {
          wrapper.removeAttribute('data-magnet-active');
        }
        if (entry.settings.onActiveChange) {
          entry.settings.onActiveChange(engaged);
        }
      }

      var steps = Math.ceil(dt / (1 / 120));
      var resting = true;
      for (var i = 0; i < steps; i += 1) {
        resting = solve(target, dt / steps);
      }
      if (resting) {
        for (var j = 0; j < keys.length; j += 1) {
          current[keys[j]] = target[keys[j]];
          velocity[keys[j]] = 0;
        }
      }
      apply();
      if (!resting) {
        raf = window.requestAnimationFrame(frame);
      } else {
        last = 0;
      }
    }

    function wake() {
      if (!raf) {
        raf = window.requestAnimationFrame(frame);
      }
    }

    var entry = {
      wrapper: wrapper,
      inner: inner,
      settings: settings,
      reduce: reduce,
      wake: wake,
      active: false
    };

    registry.add(entry);
    if (!detachGlobal) {
      detachGlobal = attachGlobal();
    }

    return {
      wrapper: wrapper,
      inner: inner,
      update: function (nextOptions) {
        entry.settings = normalizeOptions(
          Object.assign({}, opts, nextOptions || {})
        );
        opts = Object.assign({}, opts, nextOptions || {});
        arbitrate();
        wake();
      },
      destroy: function () {
        if (raf) {
          window.cancelAnimationFrame(raf);
          raf = 0;
        }
        registry.delete(entry);
        if (field.owner === entry) {
          field.owner = null;
        }
        if (!registry.size && detachGlobal) {
          detachGlobal();
          detachGlobal = null;
        }
        wrapper.removeAttribute('data-magnet-active');
        inner.style.transform = '';
        if (createdWrapper && wrapper.parentNode && targetEl) {
          wrapper.parentNode.insertBefore(targetEl, wrapper);
          wrapper.parentNode.removeChild(wrapper);
        }
      }
    };
  }

  var api = {
    DEFAULT_SPRING: DEFAULT_SPRING,
    create: createMagnet,
    attach: createMagnet
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.Magnet = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
