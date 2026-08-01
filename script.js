// Reveal on scroll
const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
    }
  });
}, { threshold: 0.15 });

reveals.forEach(el => observer.observe(el));


// Three.js hero animation
const canvas = document.getElementById('hero-canvas');

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  50,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);

camera.position.z = 22;

const renderer = new THREE.WebGLRenderer({
  canvas,
  alpha: true,
  antialias: true
});

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);


// Main particle object
const geometry = new THREE.TorusKnotGeometry(7.2, 1.9, 220, 24);

const material = new THREE.PointsMaterial({
  color: 0x4cc9f0,
  size: 0.12,
  transparent: true,
  opacity: 0.85
});

const points = new THREE.Points(geometry, material);
scene.add(points);


// Wireframe layer
const wireGeo = new THREE.TorusKnotGeometry(7.2, 1.9, 90, 10);

const wireMat = new THREE.MeshBasicMaterial({
  color: 0x1e2a38,
  wireframe: true,
  transparent: true,
  opacity: 0.35
});

const wire = new THREE.Mesh(wireGeo, wireMat);
scene.add(wire);


// Mouse interaction
let mouseX = 0;
let mouseY = 0;

window.addEventListener('mousemove', (e) => {
  mouseX = (e.clientX / window.innerWidth - 0.5);
  mouseY = (e.clientY / window.innerHeight - 0.5);
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);

  const t = clock.getElapsedTime();

  points.rotation.y = t * 0.18;
  points.rotation.x = Math.sin(t * 0.15) * 0.15;

  wire.rotation.y = -t * 0.12;
  wire.rotation.x = Math.sin(t * 0.12) * 0.08;

  camera.position.x += (mouseX * 2 - camera.position.x) * 0.03;
  camera.position.y += (-mouseY * 2 - camera.position.y) * 0.03;

  camera.lookAt(0, 0, 0);

  renderer.render(scene, camera);
}

animate();