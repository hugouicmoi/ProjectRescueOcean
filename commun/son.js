// Paysage sonore spatial. Aucun téléchargement, aucun son avant un geste volontaire.
(() => {
  'use strict';
  const boutique = !!document.querySelector('#journey');
  const bouton = document.createElement('button');
  bouton.className = 'bouton-son';
  bouton.type = 'button';
  document.body.append(bouton);
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const rand = (a, b) => a + Math.random() * (b - a);
  let audio, master, scene, reverb, bruit, surface, fond, courant, ecume, souffle;
  let actif = false, changement = false, erreur = false, moteur = null;
  let position = null, profondeur = 0, vitesse = 0, vitesseCible = 0, derniereImage = 0;
  let prochaineBulle = Infinity, prochaineBaleine = Infinity, prochaineMouette = Infinity;
  let derniereImmersion = 0, chapitre = -1, ancienneLevee = 0, priseJouee = false;
  let dernierePrise = -Infinity, dernierTick = 0, baleineEnCours = null, variante = -1;
  const voix = new Set();
  const volume = 0.62;

  function afficher() {
    const en = document.documentElement.lang === 'en';
    const texte = erreur ? (en ? 'Sound unavailable' : 'Son indisponible') :
      actif ? (en ? 'Sound: on' : 'Son : activé') : (en ? 'Sound: off' : 'Son : désactivé');
    bouton.textContent = texte;
    bouton.setAttribute('aria-pressed', String(actif));
  }
  afficher();
  function cible(param, valeur, t, tau = 0.2) {
    // Annule les anciennes consignes sans créer de discontinuité de valeur.
    if (typeof param.cancelAndHoldAtTime === 'function') param.cancelAndHoldAtTime(t);
    else param.cancelScheduledValues(t);
    param.setTargetAtTime(valeur, t, tau);
  }
  function gain(v) { const g = audio.createGain(); g.gain.value = v; return g; }
  function filtre(type, freq, q = 0.707) {
    const f = audio.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q; return f;
  }
  function pan(v) {
    if (!audio.createStereoPanner) return gain(1);
    const p = audio.createStereoPanner(); p.pan.value = v; return p;
  }
  // Bruit rose stereo, raccordé par fondu : plus naturel et moins agressif que le bruit blanc.
  function texture(duree, rose = true, canaux = 2) {
    const n = Math.round(audio.sampleRate * duree), b = audio.createBuffer(canaux, n, audio.sampleRate);
    for (let c = 0; c < canaux; c++) {
      const x = b.getChannelData(c); let a = 0, k = 0, m = 0;
      for (let i = 0; i < n; i++) {
        const w = Math.random() * 2 - 1;
        a = 0.997 * a + w * 0.048; k = 0.97 * k + w * 0.13; m = 0.79 * m + w * 0.3;
        x[i] = rose ? (a + k + m + w * 0.24) * 0.36 : w * 0.6;
      }
      const fade = Math.min(Math.floor(audio.sampleRate * 0.12), n / 4 | 0);
      // Relie le début et la fin à zéro sans clic au raccord.
      for (let i = 0; i < fade; i++) {
        const q = Math.sin(i / fade * Math.PI / 2);
        x[i] *= q; x[n - 1 - i] *= q;
      }
    }
    return b;
  }
  function couche(type, freq, bas, panoramique) {
    const s = audio.createBufferSource(), f = filtre(type, freq), h = filtre('highpass', bas), g = gain(0), p = pan(panoramique);
    s.buffer = bruit; s.loop = true;
    s.connect(h).connect(f).connect(g).connect(p).connect(scene);
    s.start(0, rand(0, bruit.duration - 0.5));
    return {f, h, g, p};
  }
  function init() {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) throw new Error('Web Audio unavailable');
    audio = new Context();
    master = gain(0); scene = gain(0.9);
    const safety = audio.createDynamicsCompressor();
    safety.threshold.value = -17; safety.knee.value = 20; safety.ratio.value = 5;
    safety.attack.value = 0.025; safety.release.value = 0.32;
    scene.connect(safety).connect(master).connect(audio.destination);
    reverb = audio.createConvolver();
    const n = Math.floor(audio.sampleRate * 3.2), ir = audio.createBuffer(2, n, audio.sampleRate);
    for (let c = 0; c < 2; c++) {
      const x = ir.getChannelData(c); let smooth = 0;
      for (let i = 0; i < n; i++) {
        smooth = 0.83 * smooth + 0.17 * rand(-1, 1);
        const t = i / audio.sampleRate;
        x[i] = smooth * Math.exp(-t * 2.6) * Math.min(1, t / 0.045);
      }
    }
    reverb.buffer = ir; reverb.connect(gain(0.29)).connect(scene);
    bruit = texture(23);
    surface = couche('lowpass', 2400, 100, -0.22);
    ecume = couche('bandpass', 1650, 500, 0.23);
    fond = couche('lowpass', 360, 43, 0);
    courant = couche('lowpass', 750, 100, 0);
    souffle = couche('bandpass', 480, 70, 0.05);
    dernierTick = audio.currentTime;
  }
  function sortie(g, p, wet = 0.2) {
    g.connect(p).connect(scene);
    if (wet > 0) p.connect(gain(wet)).connect(reverb);
  }
  function suivre(s) { voix.add(s); s.onended = () => { voix.delete(s); try { s.disconnect(); } catch {} }; }
  // Les sons ponctuels s'éteignent immédiatement quand on coupe le son.
  function couperVoix() {
    for (const s of voix) { try { s.stop(audio.currentTime + 0.12); } catch {} }
    baleineEnCours = null;
  }
  function eau(freq, duree, vol, retard = 0, attaque = 0.12, fin = freq, stereo = 0) {
    const t = audio.currentTime + retard, s = audio.createBufferSource(), f = filtre('bandpass', freq, 0.65), g = gain(0.0001);
    s.buffer = bruit;
    f.frequency.setValueAtTime(freq, t); f.frequency.exponentialRampToValueAtTime(fin, t + duree);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(attaque, duree * 0.45));
    g.gain.exponentialRampToValueAtTime(0.0001, t + duree);
    s.connect(f).connect(g); sortie(g, pan(stereo), 0.15);
    suivre(s); s.start(t, rand(0, bruit.duration - duree - 0.1)); s.stop(t + duree);
  }
  function bulle(retard = 0) {
    const t = audio.currentTime + retard, d = rand(0.13, 0.34), f = rand(140, 470);
    const o = audio.createOscillator(), g = gain(0.0001), l = filtre('lowpass', 950);
    o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * rand(1.3, 1.8), t + d * 0.4);
    o.frequency.exponentialRampToValueAtTime(f * 0.8, t + d);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(rand(0.008, 0.018), t + 0.025);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(l).connect(g); sortie(g, pan(rand(-0.65, 0.65)), 0.3);
    suivre(o); o.start(t); o.stop(t + d);
  }
  function prise() {
    if (!actif || document.hidden || !audio || audio.currentTime - dernierePrise < 1.4) return;
    dernierePrise = audio.currentTime;
    eau(1150, 0.85, 0.18, 0, 0.075, 370, -0.15);
    eau(370, 1.15, 0.13, 0.03, 0.18, 140, 0.13);
    for (let i = 0; i < 5; i++) eau(rand(750, 1900), rand(0.2, 0.42), rand(0.014, 0.03), 0.18 + i * 0.14, 0.035, 430, rand(-0.55, 0.55));
  }
  function cri(retard = 0, cote = rand(-0.8, 0.8)) {
    const t = audio.currentTime + retard, d = rand(0.55, 0.85), o = audio.createOscillator(), g = gain(0.0001), f = filtre('bandpass', 1750, 0.75);
    o.type = 'triangle';
    const base = rand(650, 810);
    o.frequency.setValueCurveAtTime(Float32Array.from([0.85, 1.03, 1.43, 1.36, 1.08, 0.83, 0.75], v => v * base), t, d);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.025, t + 0.15); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(f).connect(g); sortie(g, pan(cote), 0.07); suivre(o); o.start(t); o.stop(t + d);
  }
  // Vocalisations originales synthétisées : contours irréguliers, harmoniques et vibrato.
  // Trois phrases alternées, inspirées des chants de baleines à bosse (pas un enregistrement animal).
  const phrases = [
    [{d: 3.9, f: [110, 125, 180, 246, 205, 143, 102]}, {d: 2.9, f: [155, 222, 194, 123, 83]}],
    [{d: 5.3, f: [83, 92, 111, 150, 133, 171, 148, 87]}, {d: 2.2, f: [224, 286, 187, 131]}],
    [{d: 2.1, f: [160, 205, 291, 238, 140]}, {d: 3.5, f: [122, 161, 210, 184, 137, 95]}, {d: 2.1, f: [105, 120, 98, 76]}],
  ];
  function chant() {
    if (boutique || baleineEnCours || !actif || document.hidden) return;
    variante = (variante + 1 + Math.floor(Math.random() * (phrases.length - 1))) % phrases.length;
    const notes = phrases[variante], t0 = audio.currentTime + 0.05;
    let t = t0;
    const d = clamp(profondeur), cote = rand(-0.75, 0.75), tonalite = rand(0.89, 1.12);
    const bus = gain(0.0001), low = filtre('lowpass', 900 + d * 950), p = pan(cote);
    const amp = 0.10 + d * 0.13;
    if (p.pan) { p.pan.setValueAtTime(cote, t0); p.pan.linearRampToValueAtTime(clamp(cote + rand(-0.35, 0.35), -0.85, 0.85), t0 + 8); }
    bus.gain.setValueAtTime(amp, t0); bus.connect(low); sortie(low, p, 0.8);
    const token = {}; baleineEnCours = token;
    for (const note of notes) {
      const duree = note.d * rand(0.92, 1.08), enveloppe = gain(0.0001);
      const f0 = note.f.map(f => f * tonalite);
      enveloppe.gain.setValueAtTime(0.0001, t);
      enveloppe.gain.linearRampToValueAtTime(0.78, t + duree * 0.21);
      enveloppe.gain.linearRampToValueAtTime(0.56, t + duree * 0.56);
      enveloppe.gain.exponentialRampToValueAtTime(0.0001, t + duree);
      enveloppe.connect(bus);
      const vibrato = audio.createOscillator(), vg = gain(rand(2, 4.5));
      vibrato.frequency.value = rand(3.2, 5.4); vibrato.connect(vg);
      suivre(vibrato); vibrato.start(t); vibrato.stop(t + duree);
      const partials = [0.72, 0.25, 0.12, 0.045, 0.018];
      partials.forEach((v, i) => {
        const osc = audio.createOscillator(), a = gain(v * rand(0.84, 1.12)), h = i + 1;
        osc.frequency.setValueCurveAtTime(Float32Array.from(f0, f => f * h), t, duree);
        vg.connect(osc.frequency); osc.connect(a).connect(enveloppe);
        suivre(osc); osc.start(t); osc.stop(t + duree);
      });
      // Un soupçon de turbulence acoustique donne une texture organique à la voix.
      eau(450, duree, 0.007 + d * 0.006, t - audio.currentTime, duree * 0.25, 210, cote);
      t += duree + rand(0.45, 1.0);
    }
    const dernier = audio.createBufferSource(); dernier.buffer = audio.createBuffer(1, 1, audio.sampleRate);
    dernier.connect(gain(0)).connect(scene); suivre(dernier);
    dernier.onended = () => { voix.delete(dernier); if (baleineEnCours === token) baleineEnCours = null; try { dernier.disconnect(); bus.disconnect(); low.disconnect(); p.disconnect(); } catch {} };
    dernier.start(t + 2.4);
  }
  function calendrier(premier = false) {
    const t = audio.currentTime;
    prochaineBulle = t + rand(1, 2.5);
    prochaineMouette = t + rand(5, 10);
    prochaineBaleine = t + (premier ? rand(7, 12) : rand(22, 38));
  }
  function mixer() {
    if (!actif || !audio || document.hidden || audio.state !== 'running') return;
    const t = audio.currentTime, dt = clamp(t - dernierTick, 0.01, 0.5); dernierTick = t;
    if (performance.now() - derniereImage > 200) vitesseCible = 0;
    vitesse += (vitesseCible - vitesse) * (1 - Math.exp(-dt * 4));
    const d = boutique ? 0 : clamp(profondeur), immersion = 1 - Math.exp(-d * 4.8);
    // Vagues non synchrones, houle longue, écume et courant avec filtrage selon la profondeur.
    const vague = Math.pow(0.5 + 0.5 * Math.sin(t * 0.78 + 0.6 * Math.sin(t * 0.24)), 2.1);
    const houle = 0.5 + 0.5 * Math.sin(t * 0.34 + 1.9);
    const petite = 0.5 + 0.5 * Math.sin(t * 1.39 + 0.7);
    cible(surface.g.gain, (0.12 + vague * 0.35) * (1 - immersion * 0.90), t, 0.35);
    cible(surface.f.frequency, 220 + (1 - immersion) * (1400 + vague * 1500), t, 0.38);
    cible(ecume.g.gain, (0.04 + vague * 0.17 + petite * 0.03) * Math.pow(1 - immersion, 2), t, 0.32);
    cible(fond.g.gain, 0.14 + immersion * 0.26 + houle * 0.10, t, 0.5);
    cible(fond.f.frequency, 310 - immersion * 145, t, 0.6);
    cible(courant.g.gain, boutique ? 0.025 : 0.035 + immersion * 0.065 + vitesse * 0.15, t, 0.28);
    cible(courant.f.frequency, 460 + vitesse * 300 - immersion * 180, t, 0.35);
    cible(souffle.g.gain, (0.015 + houle * 0.085) * (0.15 + immersion * 0.85), t, 0.7);
    if (courant.p.pan) cible(courant.p.pan, Math.sin(t * 0.19) * 0.23, t, 0.8);
    if (boutique) {
      if (t >= prochaineMouette) { const c = rand(-0.8, 0.8); cri(0, c); if (Math.random() > 0.4) cri(rand(0.9, 1.5), c); prochaineMouette = t + rand(19, 34); }
    } else {
      if (immersion > 0.25 && t >= prochaineBulle) {
        const nombre = vitesse > 0.11 ? 2 + Math.floor(vitesse * 3) : 1 + (Math.random() > 0.65 ? 1 : 0);
        for (let i = 0; i < nombre; i++) bulle(i * rand(0.08, 0.16));
        if (vitesse > 0.13) eau(540, 0.9, 0.048 * vitesse, 0, 0.23, 230, rand(-0.3, 0.3));
        prochaineBulle = t + (vitesse > 0.11 ? rand(1.2, 2.4) : rand(5, 11));
      }
      if (derniereImmersion < 0.30 && immersion >= 0.30) eau(1100, 1.3, 0.085, 0, 0.20, 200);
      if (derniereImmersion > 0.35 && immersion <= 0.25) eau(240, 1.1, 0.085, 0, 0.21, 1000);
      if (t >= prochaineBaleine && !baleineEnCours) { chant(); prochaineBaleine = t + rand(27, 44); }
    }
    derniereImmersion = immersion;
  }
  function demarrerMoteur() { if (moteur === null) moteur = setInterval(mixer, 100); }
  function arreterMoteur() { if (moteur !== null) clearInterval(moteur); moteur = null; }
  bouton.addEventListener('click', async () => {
    if (changement) return; changement = true;
    try {
      if (!audio) init();
      if (actif) {
        actif = false; cible(master.gain, 0, audio.currentTime, 0.075); couperVoix(); arreterMoteur();
      } else {
        await audio.resume(); actif = true; erreur = false; calendrier(true); dernierTick = audio.currentTime;
        cible(master.gain, document.hidden ? 0 : volume, audio.currentTime, 0.45);
        if (!document.hidden) { mixer(); demarrerMoteur(); }
      }
      afficher();
    } catch (e) { erreur = true; actif = false; arreterMoteur(); afficher(); }
    finally { changement = false; }
  });
  // API existante : les scènes visuelles restent inchangées.
  window.sonScene = (p, depth, etape, levee) => {
    const now = performance.now(), dt = clamp((now - derniereImage) / 1000, 0.008, 0.2);
    vitesseCible = position === null ? 0 : clamp(Math.abs(p - position) / dt * 4.5);
    position = p; profondeur = clamp(Number(depth) || 0); derniereImage = now;
    if (!boutique) return;
    if (etape !== chapitre) { chapitre = etape; ancienneLevee = 0; priseJouee = false; }
    if (levee < 0.25) priseJouee = false;
    if (etape >= 1 && etape <= 5 && !priseJouee && ancienneLevee < 0.68 && levee >= 0.68) { prise(); priseJouee = true; }
    ancienneLevee = levee;
  };
  document.querySelector('#reel')?.addEventListener('click', () => { setTimeout(prise, 420); });
  document.addEventListener('visibilitychange', () => {
    if (!audio || !actif) return;
    if (document.hidden) { cible(master.gain, 0, audio.currentTime, 0.075); couperVoix(); arreterMoteur(); }
    else { calendrier(true); dernierTick = audio.currentTime; cible(master.gain, volume, audio.currentTime, 0.45); mixer(); demarrerMoteur(); }
  });
  window.addEventListener('pagehide', () => { if (audio) { cible(master.gain, 0, audio.currentTime, 0.075); couperVoix(); arreterMoteur(); } });
  window.addEventListener('pageshow', e => { if (e.persisted && actif && audio && !document.hidden) { calendrier(true); cible(master.gain, volume, audio.currentTime, 0.45); demarrerMoteur(); } });
})();
