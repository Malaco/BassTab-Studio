import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export class BassScene {
  constructor(canvas) {
    this.canvas = canvas;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x111923);
    this.camera = new THREE.PerspectiveCamera(39, 1, 0.1, 100);
    this.camera.position.set(0, -0.5, 10.5);
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'low-power' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    this.renderer.shadowMap.enabled = false;
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.enablePan = false;
    this.controls.minDistance = 5.2;
    this.controls.maxDistance = 18;
    this.scene.add(new THREE.HemisphereLight(0xc5e5ff, 0x28180e, 2.0));
    const key = new THREE.DirectionalLight(0xffffff, 1.7); key.position.set(-4, 5, 9); this.scene.add(key);
    const fill = new THREE.PointLight(0x63d8bb, 13, 18); fill.position.set(4, -2, 5); this.scene.add(fill);

    this.bassGroup = new THREE.Group(); this.scene.add(this.bassGroup);
    this.neckGroup = new THREE.Group(); this.bassGroup.add(this.neckGroup);
    this.bodyGroup = new THREE.Group(); this.bassGroup.add(this.bodyGroup);
    this.noteGroup = new THREE.Group(); this.bassGroup.add(this.noteGroup);
    this.pluckGuideGroup = new THREE.Group(); this.bassGroup.add(this.pluckGuideGroup);
    this.stringCount = 5; this.instrumentType = 'electric'; this.full = false; this.style = 'jazz';
    this.showFretting = true; this.showPlucking = false; this.showFingerNumbers = true; this.flip = false;
    this.autoFollow = true; this.fretCount = 24;
    this.followTarget = new THREE.Vector3(0, 0.15, 0.1);
    this.rebuild(); this.resize(); this.animate();
    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(canvas.parentElement);
  }

  resize() {
    const w = this.canvas.clientWidth || 320, h = this.canvas.clientHeight || 280;
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); this.renderer.setSize(w, h, false);
  }
  material(color, roughness = .55, metalness = 0) { return new THREE.MeshStandardMaterial({ color, roughness, metalness }); }
  clear(group) {
    while (group.children.length) {
      const obj = group.children[0]; group.remove(obj);
      obj.traverse?.(n => {
        n.geometry?.dispose?.();
        if (Array.isArray(n.material)) n.material.forEach(m => m.dispose?.()); else n.material?.dispose?.();
      });
    }
  }

  makeBody() {
    const shape = new THREE.Shape();
    const styles = {
      jazz: [[-.75,.65],[-1.0,.1],[-.86,-.72],[-.3,-1.1],[.3,-1.05],[.86,-.65],[.98,.15],[.65,.72],[.23,.9],[-.3,.9]],
      precision: [[-.78,.78],[-1.0,.1],[-.72,-.7],[-.35,-1.0],[.35,-1.0],[.72,-.7],[1.0,.1],[.78,.78],[.28,.98],[-.28,.98]],
      modern: [[-.82,.82],[-.95,.1],[-.75,-.86],[-.32,-1.05],[.32,-1.05],[.75,-.86],[.95,.1],[.82,.82],[.35,.96],[-.35,.96]],
      stingray: [[-.78,.82],[-1.0,.2],[-.75,-.8],[-.4,-1.12],[.4,-1.12],[.75,-.8],[1.0,.2],[.78,.82],[.3,1],[-.3,1]],
      trbx: [[-.8,.78],[-.96,.1],[-.76,-.86],[-.3,-1.08],[.3,-1.08],[.76,-.86],[.96,.1],[.8,.78],[.34,.98],[-.34,.98]],
      singlecut: [[-.9,.9],[-1.05,.05],[-.75,-.95],[-.2,-1.12],[.65,-.86],[.96,-.2],[.82,.55],[.48,.95],[-.2,1.03]]
    };
    let pts = styles[this.style] || styles.jazz;
    if (this.instrumentType === 'acoustic' || this.instrumentType === 'bajoloche') {
      pts = [[-.65,.9],[-1.05,.25],[-.96,-.8],[-.55,-1.2],[.55,-1.2],[.96,-.8],[1.05,.25],[.65,.9],[.28,1.12],[-.28,1.12]];
    }
    shape.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) shape.lineTo(pts[i][0], pts[i][1]); shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, { depth: .22, bevelEnabled: true, bevelSegments: 2, steps: 1, bevelSize: .09, bevelThickness: .07, curveSegments: 4 });
    const body = new THREE.Mesh(geo, this.material(this.instrumentType === 'bajoloche' ? 0x98613a : this.instrumentType === 'acoustic' ? 0xb67a42 : this.style === 'singlecut' ? 0x6a4936 : 0x9a6038, .43));
    body.position.set(0, -5.45, -.1); this.bodyGroup.add(body);
    const pickMat = this.material(0xd2d8dc, .32, .35);
    if (this.instrumentType === 'acoustic' || this.instrumentType === 'bajoloche') {
      const hole = new THREE.Mesh(new THREE.CircleGeometry(.23, 24), this.material(0x160f0a, .9)); hole.position.set(0, -5.4, .16); this.bodyGroup.add(hole);
    } else {
      const pickupY = this.style === 'precision' ? [-5.2] : [-5.14, -5.65];
      pickupY.forEach(y => { const p = new THREE.Mesh(new THREE.BoxGeometry(.72, .14, .07), pickMat); p.position.set(0, y, .19); this.bodyGroup.add(p); });
    }
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(.95, .16, .12), this.material(0xbac6cd, .25, .7)); bridge.position.set(0, -6.13, .22); this.bodyGroup.add(bridge);
  }

  rebuild() {
    this.clear(this.neckGroup); this.clear(this.bodyGroup); this.clear(this.noteGroup); this.clear(this.pluckGuideGroup);
    const wood = this.material(0x8c5a35, .62), fretMat = this.material(0xc6d0d5, .28, .8), markers = this.material(0xe8d5a2, .5);
    const neck = new THREE.Mesh(new THREE.BoxGeometry(1.15, 7.2, .2), wood); neck.position.set(0, -.55, -.05); this.neckGroup.add(neck);
    const board = new THREE.Mesh(new THREE.BoxGeometry(1.05, 7.18, .07), this.material(0x37251e, .5)); board.position.set(0, -.55, .08); this.neckGroup.add(board);
    const nut = new THREE.Mesh(new THREE.BoxGeometry(1.12, .10, .09), this.material(0xe7e4d8, .35)); nut.position.set(0, 2.93, .16); this.neckGroup.add(nut);
    const boardLen = 6.9;
    this.fretY = [];
    for (let f = 0; f <= this.fretCount; f++) {
      const y = 2.88 - boardLen * (1 - Math.pow(2, -f / 12)); this.fretY.push(y);
      if (f > 0 && f < this.fretCount && this.instrumentType !== 'fretless') {
        const line = new THREE.Mesh(new THREE.BoxGeometry(1.07, .035, .035), fretMat); line.position.set(0, y, .15); this.neckGroup.add(line);
      }
    }
    const n = this.stringCount; this.stringX = []; const spacing = n === 6 ? .17 : n === 5 ? .205 : .25;
    for (let i = 0; i < n; i++) {
      const x = (i - (n - 1) / 2) * spacing; this.stringX.push(x);
      const string = new THREE.Mesh(new THREE.CylinderGeometry(i === 0 ? .018 : .012, i === 0 ? .018 : .012, 6.95, 5), this.material(i === 0 ? 0xb8cbd3 : 0xd5dce0, .2, .85));
      string.rotation.x = Math.PI / 2; string.position.set(x, -.55, .22); this.neckGroup.add(string);
    }
    [3,5,7,9,12,15,17,19,21,24].filter(f => f <= this.fretCount).forEach(f => {
      const y = (this.fretY[f - 1] + this.fretY[f]) / 2; const m = new THREE.Mesh(new THREE.SphereGeometry(.075, 8, 6), markers); m.position.set(0, y, .19); this.neckGroup.add(m);
      if (f === 12 || f === 24) { const m2 = m.clone(); m2.position.x = .25; this.neckGroup.add(m2); }
    });
    this.makeBody(); this.bassGroup.scale.x = this.flip ? -1 : 1;
    this.setFull(this.full); this.updateGuideVisibility();
  }

  setInstrument({ strings, style, instrumentType, full, showFretting, showPlucking, showFingerNumbers, flip, autoFollow, fretCount }) {
    const changed = this.stringCount !== strings || this.style !== style || this.instrumentType !== instrumentType || this.fretCount !== fretCount;
    const modeChanged = this.full !== full;
    this.stringCount = strings; this.style = style; this.instrumentType = instrumentType; this.full = full;
    this.showFretting = showFretting; this.showPlucking = showPlucking; this.showFingerNumbers = showFingerNumbers;
    this.flip = flip; this.autoFollow = autoFollow; this.fretCount = fretCount;
    if (changed) this.rebuild();
    else {
      this.bassGroup.scale.x = this.flip ? -1 : 1;
      if (modeChanged) this.setFull(full);
      this.updateGuideVisibility();
    }
  }

  setFull(full) {
    this.full = full; this.bodyGroup.visible = full;
    if (full) { this.camera.position.set(0, -1.1, 13.2); this.controls.target.set(0, -1.45, 0); }
    else { this.camera.position.set(0, -.35, 10.0); this.controls.target.set(0, .25, 0); }
    this.followTarget.copy(this.controls.target); this.camera.updateProjectionMatrix();
  }

  updateGuideVisibility() {
    // No inaccurate hand meshes are rendered. These are clear position guides only.
    this.noteGroup.visible = this.showFretting;
    this.pluckGuideGroup.visible = this.showPlucking && this.full;
  }

  showNote(stringIndex, fret, tech = '', finger = '') {
    this.clear(this.noteGroup); this.clear(this.pluckGuideGroup);
    if (stringIndex < 0 || stringIndex >= this.stringX.length) return;
    const maxFret = Math.min(this.fretCount, this.fretY.length - 1);
    fret = Math.max(0, Math.min(maxFret, Number(fret) || 0));
    const y = fret === 0 ? this.fretY[0] - .08 : (this.fretY[fret - 1] + this.fretY[fret]) / 2;
    const x = this.stringX[stringIndex];
    const glowColor = tech === 'ch' ? 0xffa34f : tech === 'S' || tech === 'P' ? 0xffd166 : 0x61efb8;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.16, .035, 7, 24), this.material(glowColor, .22, .2));
    ring.position.set(x, y, .34); this.noteGroup.add(ring);
    const dot = new THREE.Mesh(new THREE.SphereGeometry(.075, 10, 8), this.material(0xffffff, .22)); dot.position.set(x, y, .36); this.noteGroup.add(dot);

    if (this.showFingerNumbers && finger) {
      const c = document.createElement('canvas'); c.width = 128; c.height = 128;
      const g = c.getContext('2d'); g.fillStyle = '#10251d'; g.beginPath(); g.arc(64, 64, 49, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#77f3c5'; g.lineWidth = 7; g.stroke(); g.fillStyle = '#f2fff9'; g.font = 'bold 72px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(finger), 64, 66);
      const tex = new THREE.CanvasTexture(c); const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
      sprite.scale.set(.34, .34, .34); sprite.position.set(x + .23, y + .08, .43); this.noteGroup.add(sprite);
    }

    const pluck = new THREE.Mesh(new THREE.TorusGeometry(.10, .025, 6, 18), this.material(0xffbd69, .3, .1));
    pluck.position.set(x, -5.02, .3); this.pluckGuideGroup.add(pluck);
    if (this.autoFollow) this.focusOn(x, y + .15);
    this.updateGuideVisibility();
  }

  focusOn(x, y) {
    const clampedY = Math.max(-2.4, Math.min(2.5, y));
    this.followTarget.set(x, clampedY, .18);
  }
  resetCamera() { this.controls.reset(); this.followTarget.copy(this.controls.target); }
  animate() {
    this.renderer.setAnimationLoop(() => {
      if (this.autoFollow) {
        const oldTarget = this.controls.target.clone();
        this.controls.target.lerp(this.followTarget, .075);
        this.camera.position.add(this.controls.target.clone().sub(oldTarget));
      }
      this.controls.update(); this.renderer.render(this.scene, this.camera);
    });
  }
  dispose() { this.resizeObserver?.disconnect(); this.renderer.dispose(); this.controls.dispose(); }
}
