import * as THREE from 'three';
import { WALL_H, M } from './config.js';
import { scene } from './state.js';

/* ---------- pencahayaan lukisan ---------- */
export function buildPaintingLights() {
  const wallZ = M(28);

  
  const lights = [
    // Mona Lisa
    {
      x: M(785),
      z: M(28) + 2.5,
      targetX: M(785),
      targetZ: M(28) + 0.19
    },

    // Girl with a Pearl Earring
    {
      x: M(890),
      z: M(28) + 2.5,
      targetX: M(890),
      targetZ: M(28) + 0.19
    },

    // Self-Portrait
    {
      x: M(971) - 2.5,
      z: M(220),
      targetX: M(971) - 0.19,
      targetZ: M(220)
    },

    // The Starry Night
    {
      x: M(971) - 2.5,
      z: M(100),
      targetX: M(971) - 0.19,
      targetZ: M(100)
    },

    // The Great Wave off Kanagawa
    {
      x: M(770),
      z: M(520) - 2.5,
      targetX: M(770),
      targetZ: M(520) - 0.19
    },

    // Lady with an Ermine
    {
      x: M(708) + 2.5,
      z: M(415),
      targetX: M(708) + 0.19,
      targetZ: M(415)
    },

    // Wanderer above the Sea of Fog
    {
      x: M(708) + 2.5,
      z: M(260),
      targetX: M(708) + 0.19,
      targetZ: M(260)
    },

    // The Scream
    {
      x: M(885),
      z: M(312) + 2.5,
      targetX: M(885),
      targetZ: M(312) + 0.19
    },

    // Café Terrace at Night
    {
      x: M(885),
      z: M(305) - 2.5,
      targetX: M(885),
      targetZ: M(305) - 0.19
    },

    // The Persistence of Memory
    {
      x: M(900),
      z: M(520) - 2.5,
      targetX: M(900),
      targetZ: M(520) - 0.19
    },

    // The Night Watch
    {
      x: M(971) - 2.5,
      z: M(415),
      targetX: M(971) - 0.19,
      targetZ: M(415)
    },

    // The School of Athens
    {
      x: M(120),
      z: M(648) - 2.5,
      targetX: M(120),
      targetZ: M(648) - 0.19
    },

    // Sunflowers
    {
      x: M(47) + 2.5,
      z: M(575),
      targetX: M(47) + 0.19,
      targetZ: M(575)
    },

    // Guernica
    {
      x: M(407) - 2.5,
      z: M(570),
      targetX: M(407) - 0.19,
      targetZ: M(570)
    },

    // Girl before a Mirror
    {
      x: M(47) + 2.5,
      z: M(460),
      targetX: M(47) + 0.19,
      targetZ: M(460)
    },

    // Crazy Woman with Cats
    {
      x: M(220),
      z: M(648) - 2.5,
      targetX: M(220),
      targetZ: M(648) - 0.19
    },

    // The Old Guitarist
    {
      x: M(325),
      z: M(648) - 2.5,
      targetX: M(325),
      targetZ: M(648) - 0.19
    },

    // The Swing
    {
      x: M(343),
      z: M(485) + 2.5,
      targetX: M(343),
      targetZ: M(485) + 0.19
    },

    // The Son of Man
    {
      x: M(291) - 2.5,
      z: M(430),
      targetX: M(291) - 0.19,
      targetZ: M(430)
    },

    // The Weeping Woman
    {
      x: M(220),
      z: M(378) + 2.5,
      targetX: M(220),
      targetZ: M(378) + 0.19
    },

    // Bedtime Aviation
    {
      x: M(47) + 2.5,
      z: M(290),
      targetX: M(47) + 0.19,
      targetZ: M(290)
    },

    // The Phenomenon of Floating
    {
      x: M(47) + 2.5,
      z: M(205),
      targetX: M(47) + 0.19,
      targetZ: M(205)
    },

    // The Arboreal Office
    {
      x: M(47) + 2.5,
      z: M(125),
      targetX: M(47) + 0.19,
      targetZ: M(125)
    },

    // Water Dancing
    {
      x: M(120),
      z: M(54) + 2.5,
      targetX: M(120),
      targetZ: M(54) + 0.19
    },

    // The Accolade
    {
      x: M(220),
      z: M(54) + 2.5,
      targetX: M(220),
      targetZ: M(54) + 0.19
    },

    // The Last Supper
    {
      x: M(231),
      z: M(305) - 2.5,
      targetX: M(231),
      targetZ: M(305) - 0.19
    }
  ];


    
 

  const ceilingY = WALL_H;

  const lampMat = new THREE.MeshStandardMaterial({
    color: 0x171717,
    roughness: 0.35,
    metalness: 0.8
  });

  const lensMat = new THREE.MeshBasicMaterial({
    color: 0xffe5b5
  });

  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xffd99a,
    transparent: true,
    opacity: 0.035,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  lights.forEach((item) => {
    const lampPosition = new THREE.Vector3(
      item.x,
      ceilingY - 0.08,
      item.z
    );

    const targetPosition = new THREE.Vector3(
      item.targetX,
      1.8,
      item.targetZ
    );

    const direction = new THREE.Vector3()
      .subVectors(targetPosition, lampPosition)
      .normalize();

    // Dudukan lampu
    const mount = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.075, 0.06, 24),
      lampMat
    );

    mount.position.set(
      item.x,
      ceilingY - 0.03,
      item.z
    );

    scene.add(mount);

    // Batang penghubung
    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.025, 0.12, 16),
      lampMat
    );

    stem.position.set(
      item.x,
      ceilingY - 0.12,
      item.z
    );

    scene.add(stem);

    // Badan lampu
    const lampLength = 0.28;

    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(
        0.065,
        0.105,
        lampLength,
        24
      ),
      lampMat
    );

    body.position.copy(lampPosition)
      .addScaledVector(direction, lampLength / 2);

    body.quaternion.setFromUnitVectors(
      new THREE.Vector3(0, -1, 0),
      direction
    );

    scene.add(body);

    // Lensa lampu
    const lensPosition = lampPosition.clone()
      .addScaledVector(direction, lampLength);

    const lens = new THREE.Mesh(
      new THREE.CircleGeometry(0.075, 24),
      lensMat
    );

    lens.position.copy(lensPosition);

    lens.quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 0, 1),
      direction
    );

    scene.add(lens);

    // Spotlight
    const light = new THREE.SpotLight(
      0xffdfad,
      1.8,
      4,
      Math.PI / 7,
      0.25,
      1
    );

    light.position.copy(lensPosition);
    light.target.position.copy(targetPosition);

    scene.add(light);
    scene.add(light.target);

    // Visualisasi kerucut cahaya
    const beamLength = lensPosition.distanceTo(targetPosition);

    const beam = new THREE.Mesh(
      new THREE.ConeGeometry(
        0.35,
        beamLength,
        32,
        1,
        true
      ),
      beamMat
    );

    beam.position.copy(lensPosition)
      .add(targetPosition)
      .multiplyScalar(0.5);

    beam.quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      direction.clone().negate()
    );

    scene.add(beam);
  });
}
