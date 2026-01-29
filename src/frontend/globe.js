import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export class GlobeManager {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) throw new Error("Missing container");

        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        this.textureLoader = new THREE.TextureLoader();
        this.pins = [];
        this.globe = null;

        this.init();
    }

    init() {
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.container.appendChild(this.renderer.domElement);

        this.controls = new OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;
        this.controls.minDistance = 1.2;
        this.controls.maxDistance = 5;

        this.addStarfield();

        const ambient = new THREE.AmbientLight(0xffffff, 0.5);
        this.scene.add(ambient);
        const sun = new THREE.DirectionalLight(0xffffff, 1.2);
        sun.position.set(5, 3, 5);
        this.scene.add(sun);

        // Globe
        const geometry = new THREE.SphereGeometry(1, 128, 128);
        this.earthMaterial = new THREE.MeshStandardMaterial({
            color: 0x112244,
            metalness: 0.1,
            roughness: 0.6
        });
        this.globe = new THREE.Mesh(geometry, this.earthMaterial);
        this.scene.add(this.globe);

        // Atmosphere
        const atmoGeometry = new THREE.SphereGeometry(1.05, 128, 128);
        const atmoMaterial = new THREE.MeshBasicMaterial({
            color: 0x3366ff,
            transparent: true, opacity: 0.1, side: THREE.BackSide
        });
        this.scene.add(new THREE.Mesh(atmoGeometry, atmoMaterial));

        // Texture Load
        this.textureLoader.load('https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg', (t) => {
            this.earthMaterial.map = t;
            this.earthMaterial.color.set(0xffffff);
            this.earthMaterial.needsUpdate = true;
            document.getElementById('loading-overlay')?.remove();
        });

        this.camera.position.z = 2.5;
        window.addEventListener('resize', () => this.onResize());
    }

    addStarfield() {
        const vertices = [];
        for (let i = 0; i < 5000; i++) {
            vertices.push(THREE.MathUtils.randFloatSpread(500), THREE.MathUtils.randFloatSpread(500), THREE.MathUtils.randFloatSpread(500));
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
        this.scene.add(new THREE.Points(geo, new THREE.PointsMaterial({ color: 0x888888, size: 0.15 })));
    }

    createPin(lat, lon, cityData) {
        const phi = (90 - lat) * (Math.PI / 180);
        const theta = (lon + 180) * (Math.PI / 180);

        // Convert to Cartesian
        const x = -(Math.sin(phi) * Math.cos(theta));
        const y = Math.cos(phi);
        const z = (Math.sin(phi) * Math.sin(theta));

        // Create Container for Pin and Ring
        const pinGroup = new THREE.Group();
        pinGroup.position.set(x, y, z);
        pinGroup.userData = { type: 'city', ...cityData };

        const pinGeo = new THREE.SphereGeometry(0.02, 16, 16);
        const pinMat = new THREE.MeshBasicMaterial({ color: 0xff3333 });
        const pinMesh = new THREE.Mesh(pinGeo, pinMat);
        pinGroup.add(pinMesh);

        // Emissive Ring
        const ringGeo = new THREE.TorusGeometry(0.025, 0.002, 8, 32);
        const ringMat = new THREE.MeshBasicMaterial({ color: 0xff3333, transparent: true, opacity: 0.6 });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.lookAt(0, 0, 0); // Orient to center
        pinGroup.add(ring);

        // ATTACH TO GLOBE (Fixes the movement bug)
        this.globe.add(pinGroup);
        this.pins.push(pinGroup);
        return pinGroup;
    }

    onResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    getIntersections(event) {
        const mouse = new THREE.Vector2((event.clientX / window.innerWidth) * 2 - 1, -(event.clientY / window.innerHeight) * 2 + 1);
        const raycaster = new THREE.Raycaster();
        raycaster.setFromCamera(mouse, this.camera);

        // Check Pins first (using the globe's children)
        const pinIntersects = raycaster.intersectObjects(this.pins, true);
        if (pinIntersects.length > 0) {
            // Traverse up to find the group with userData
            let target = pinIntersects[0].object;
            while (target && !target.userData.type) {
                target = target.parent;
            }
            return target ? target.userData : null;
        }

        // Return null for globe clicks to satisfy [US.2] - Discrete Interaction
        // Only return 'city' type interactions
        return null;
    }

    animate() {
        requestAnimationFrame(() => this.animate());
        this.controls.update();
        if (this.globe) {
            this.globe.rotation.y += 0.0005;
        }
        this.renderer.render(this.scene, this.camera);
    }
}
