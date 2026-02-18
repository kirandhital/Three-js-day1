import * as THREE from 'three';

// this is a scene comment 
const scene = new THREE.Scene();
// this is a camera angle comment
const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );
// this is a renderer comment 
const renderer = new THREE.WebGLRenderer();
// this is a renderer size comment 
renderer.setSize( window.innerWidth, window.innerHeight );
// this is  a creationg Animation Loop  for animation comment 
renderer.setAnimationLoop( animate );
// this is a appending renderer to the document body comment
document.body.appendChild( renderer.domElement );
// this is a creating  a cube geometry and material comment 
const geometry = new THREE.BoxGeometry( 1, 1, 1 );
// this is a creating a basic material with a color comment 
const material = new THREE.MeshBasicMaterial( { color: 0x00ff00 } );
// this is a creating a mesh by combining geometry and material comment 
const cube = new THREE.Mesh( geometry, material );
// this is a adding the cube to the scene comment 
scene.add( cube );
// it sate to be the camera position on the z-axis comment
camera.position.z = 5;

function animate() {

  cube.rotation.x += 0.01;
  cube.rotation.y += 0.01;

  renderer.render( scene, camera );

}