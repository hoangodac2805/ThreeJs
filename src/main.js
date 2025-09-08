import './style.css'
import * as THREE from 'three'
console.log(THREE)


const clientWidth = window.innerWidth;
const clientHeight = window.innerHeight;

const canvas = document.querySelector(".webgl")

const scene = new THREE.Scene()

const geometry = new THREE.BoxGeometry( 1, 1, 1 ); 
const material = new THREE.MeshBasicMaterial( {color: 0xff0000} ); 
const mesh = new THREE.Mesh(geometry,material);
scene.add(mesh)

const camera = new THREE.PerspectiveCamera(90,clientWidth / clientHeight);
camera.position.z = 5;
camera.position.y = -1;
camera.position.x = -2;
scene.add(camera);


const renderer = new THREE.WebGLRenderer({
    canvas:canvas
})

renderer.setSize(clientWidth,clientHeight);
renderer.render(scene,camera)