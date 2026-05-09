
// =========================
// THREE.JS SETUP
// =========================

const canvas = document.getElementById("three-canvas");

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  45,
  canvas.clientWidth / 500,
  0.1,
  1000
);

camera.position.set(0, 1, 3);

const renderer = new THREE.WebGLRenderer({
  canvas,
  alpha: true
});

renderer.setSize(canvas.clientWidth, 500);

// LIGHTS
const light1 = new THREE.AmbientLight(0xffffff, 1.5);
scene.add(light1);

const light2 = new THREE.DirectionalLight(0xffffff, 2);
light2.position.set(2, 2, 2);
scene.add(light2);

// LOAD MODEL
const loader = new THREE.GLTFLoader();

let model;

loader.load("assets/models/product.glb", function(gltf){
  model = gltf.scene;
  scene.add(model);
});

// ANIMATE
function animate(){
  requestAnimationFrame(animate);

  if(model){
    model.rotation.y += 0.01;
  }

  renderer.render(scene, camera);
}

animate();