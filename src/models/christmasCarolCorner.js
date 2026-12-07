import * as THREE from 'three';
import { tagEditable, tagInteractive } from './helpers.js';
import { CAROL_CHARACTER_PROFILES, createCarolCastAndPlay } from './carolStagePlay.js';

export function createChristmasCarolCorner(haloTexture) {
  const group = new THREE.Group();
  tagEditable(group, '📖 圣诞颂歌舞台');
  group.position.set(-5.2, 0, 4.6);

  // Story plaza snow-rimmed stone stage
  const plaza = new THREE.Mesh(
    new THREE.CylinderGeometry(2.75, 2.95, 0.14, 28),
    new THREE.MeshStandardMaterial({ color: 0xc5cedb, roughness: 0.85 })
  );
  plaza.position.y = 0.07;
  plaza.receiveShadow = true;
  group.add(plaza);

  // Open Giant Storybook monument at the back edge of the plaza
  const pedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 0.55, 0.8, 12),
    new THREE.MeshStandardMaterial({ color: 0x6b3e24, roughness: 0.7 })
  );
  pedestal.position.set(0, 0.45, -1.85);
  group.add(pedestal);

  const bookGroup = new THREE.Group();
  bookGroup.position.set(0, 0.92, -1.85);
  bookGroup.rotation.x = 0.45;
  const pageMat = new THREE.MeshStandardMaterial({
    color: 0xfff4dc,
    emissive: 0xffd578,
    emissiveIntensity: 0.25,
    roughness: 0.65
  });
  const coverMat = new THREE.MeshStandardMaterial({ color: 0x9b232b, roughness: 0.5 });
  const leftPage = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.06, 0.76), pageMat);
  leftPage.position.x = -0.32;
  leftPage.rotation.z = 0.14;
  const rightPage = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.06, 0.76), pageMat);
  rightPage.position.x = 0.32;
  rightPage.rotation.z = -0.14;
  const cover = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.04, 0.82), coverMat);
  cover.position.y = -0.04;
  bookGroup.add(cover, leftPage, rightPage);

  tagInteractive(bookGroup, {
    type: 'carolBook',
    label: '📖 《圣诞颂歌》故事书（点击观看人物现场演绎童话故事！）'
  });
  group.add(bookGroup);

  // Warm story corner light
  const cornerLight = new THREE.PointLight(0xffcf87, 2.6, 9, 1.5);
  cornerLight.position.set(0, 2.6, 0);
  group.add(cornerLight);

  // Live 3D Cast & Story Props — clicking each character opens their Bio Profile,
  // while clicking the Storybook above launches the 5-act 3D story play!
  const castPlay = createCarolCastAndPlay({
    haloTexture,
    includeTinytim: true,
    scale: 1,
    onInteract: (key) => {
      const profile = CAROL_CHARACTER_PROFILES[key];
      const name = profile ? `${profile.icon} ${profile.name}` : '🎭 圣诞颂歌人物';
      return {
        type: 'carolCharacter',
        characterId: key,
        label: `${name}（点击查看人物资料与故事事迹）`
      };
    }
  });
  castPlay.stage.position.set(0, 0.14, 0.05);
  group.add(castPlay.stage);

  function startStoryPlay(onActChange, onComplete) {
    castPlay.startPlay({ onActChange, onComplete });
  }

  function stopStoryPlay() {
    castPlay.stopPlay();
  }

  function update(dt, elapsed) {
    castPlay.update(dt, elapsed);
  }

  return {
    group,
    castPlay,
    startStoryPlay,
    stopStoryPlay,
    update
  };
}
