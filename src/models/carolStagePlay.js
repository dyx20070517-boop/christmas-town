import * as THREE from 'three';
import { createFairyPineTree, tagInteractive } from './helpers.js';
import { createTweedFabricTexture } from '../textures.js';

export const CAROL_CHARACTER_PROFILES = {
  scrooge: {
    icon: '🎩',
    name: '埃比尼泽·斯克鲁奇',
    subtitle: 'Ebenezer Scrooge · 伦敦老守财奴 → 暖心圣诞爷爷',
    bio: '一位脾气古怪、整日守着账本与金币的维多利亚老先生。他起初讨厌圣诞节，觉得一切温暖与祝福都是“胡说八道”。',
    deeds: [
      '在寒风凛冽的平安夜，他拒绝给穷人捐款，只顾在账桌前清点冰冷的金币。',
      '一夜之间跟随过去、现在、未来三位圣诞之灵穿越时光，看清了孤独贪婪的结局。',
      '圣诞清晨幡然醒悟！他买下最大的火鸡送给鲍勃一家，慷慨捐助穷人，变成全城最懂得分享与爱的老人。'
    ]
  },
  past: {
    icon: '🔮',
    name: '过去之灵',
    subtitle: 'Ghost of Christmas Past · 澄澈镂空水晶之灵',
    bio: '通体如纯净水晶球般透明、内心空灵澄澈的时间精灵，象征着尘封却永不褪色的纯真记忆。',
    deeds: [
      '在午夜钟声敲响时轻轻唤醒斯克鲁奇，牵起他的手飞越白雪皑皑的时光长河。',
      '带他重回孤独的寄宿学校、热闹的学徒舞会，以及当年为了金钱而错过的挚爱。',
      '用柔和的记忆之光融化了斯克鲁奇冰封多年的心墙，让他第一次流下怀念的泪水。'
    ]
  },
  present: {
    icon: '❄️',
    name: '现在之灵',
    subtitle: 'Ghost of Christmas Present · 落雪冰晶之灵',
    bio: '半透明的冰晶身躯里飘落着细碎温柔的冬雪，头戴冬青花环、手举暖光火炬，代表着当下的团圆与丰饶。',
    deeds: [
      '带斯克鲁奇走进灯火通明的伦敦街头，感受每个平凡家庭在雪夜里的欢声笑语。',
      '领他悄悄望向书记员鲍勃简陋却满是爱意的小屋，看见体弱却乐观的小蒂姆高举酒杯祝福大家。',
      '用体内纷飞的雪花与火炬的暖意告诉斯克鲁奇：珍惜此刻身边的人，就是最珍贵的财富。'
    ]
  },
  future: {
    icon: '✨',
    name: '未来之灵',
    subtitle: 'Ghost of Christmas Yet to Come · 星光幽影水晶之灵',
    bio: '身披半透明深蓝幽影水晶长袍、体内闪烁着点点神秘星光的沉默使者，象征着尚未定型却充满警示的未来。',
    deeds: [
      '一言不发地伸出星光袖袍，领着斯克鲁奇穿过寂静冷清的未来冬夜。',
      '向他展示了一块无人探望的冰冷墓碑，以及如果继续冷酷下去将面临的孤寂结局。',
      '在斯克鲁奇跪地痛哭、立誓改过自新之时，化作点点星光消散，把改写命运的权利交还给他。'
    ]
  },
  tinytim: {
    icon: '🧣',
    name: '鲍勃与小蒂姆',
    subtitle: 'Bob Cratchit & Tiny Tim · 温暖善良的克莱奇特父子',
    bio: '鲍勃是斯克鲁奇手下勤恳温和的书记员；儿子小蒂姆虽然拄着小木拐杖、身体虚弱，却拥有全镇最纯净灿烂的笑容。',
    deeds: [
      '即便家境清贫，父子俩依然用满桌热气腾腾的圣诞布丁和笑声点亮了小小的家。',
      '在圣诞晚餐上，小蒂姆笑着说出那句经典祝福：“愿上帝保佑我们每一个人！”',
      '他们真挚的善良深深打动了斯克鲁奇，最终迎来了斯克鲁奇送来的丰盛礼物与精心照料，小蒂姆也重获健康。'
    ]
  }
};

export const CAROL_ACT_NARRATIONS = [
  {
    act: 0,
    title: '第一幕 · 冰冷账本与平安夜',
    shortLabel: '💰 第一幕：寒夜里守着账本与金币的斯克鲁奇',
    narration:
      '很久很久以前，在一个飘着细雪的平安夜，老守财奴斯克鲁奇正弯着腰守在账桌前数着金币。他觉得圣诞节不过是浪费时间，却不知道，一场神奇的雪夜旅程即将开始。'
  },
  {
    act: 1,
    title: '第二幕 · 镂空水晶的过去之灵',
    shortLabel: '🔮 第二幕：水晶过去之灵点亮童年圣诞树的回忆',
    narration:
      '叮咚！澄澈透明的过去之灵飘然而至。她像一颗空灵的水晶球，轻轻点亮了童年那棵温暖的圣诞树，让斯克鲁奇重新想起了曾经爱笑、也渴望被爱的自己。'
  },
  {
    act: 2,
    title: '第三幕 · 漫天落雪的现在之灵',
    shortLabel: '❄️ 第三幕：落雪现在之灵带来丰盛餐桌与小蒂姆的笑声',
    narration:
      '接着，体内飘落着小雪花的现在之灵举起金色火炬，带他来到热气腾腾的圣诞餐桌旁。拄着拐杖的小蒂姆开心地跳着、笑着祝福每一个人，温暖瞬间包围了整个房间。'
  },
  {
    act: 3,
    title: '第四幕 · 闪烁星光的未来之灵',
    shortLabel: '✨ 第四幕：星光未来之灵指引冰冷结局，斯克鲁奇醒悟',
    narration:
      '夜色沉静下来，体内闪烁着点点星光的未来之灵悄然现身。他静静指向雪地里孤单的石碑，斯克鲁奇终于明白，只有爱与分享才能温暖人心，他发誓一定要改变！'
  },
  {
    act: 4,
    title: '第五幕 · 清晨重生与圣诞礼物',
    shortLabel: '🎁 第五幕：清晨重生！送上大礼物与大家一起欢呼',
    narration:
      '圣诞节的阳光洒满小镇！斯克鲁奇高兴地抱起大大的红礼盒跑出门来，和小蒂姆、鲍勃还有三位圣诞之灵一起欢呼起舞。祝大家圣诞快乐，温暖常伴身旁！'
  }
];

/**
 * Builds the 5 iconic characters from "A Christmas Carol" with distinct
 * fairy-tale silhouettes and returns both the character groups and an
 * interactive 3D mini-play controller that physically acts out the story.
 */
export function createCarolCastAndPlay({
  haloTexture,
  includeTinytim = true,
  scale = 1,
  onInteract = null
} = {}) {
  const stage = new THREE.Group();
  stage.scale.setScalar(scale);

  const skinMat = new THREE.MeshStandardMaterial({ color: 0xf7cbb0, roughness: 0.72 });
  const rosyNoseMat = new THREE.MeshStandardMaterial({ color: 0xe87368, roughness: 0.65 });
  const eyeWhiteMat = new THREE.MeshStandardMaterial({ color: 0xfffaf2, roughness: 0.3 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x181518, roughness: 0.25 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xffd564, metalness: 0.82, roughness: 0.22 });
  const whiteSockMat = new THREE.MeshStandardMaterial({ color: 0xf6f0e4, roughness: 0.88 });
  const whiteFurMat = new THREE.MeshStandardMaterial({ color: 0xfff8f0, roughness: 0.92 });
  const bootMat = new THREE.MeshStandardMaterial({ color: 0x1d191a, roughness: 0.42 });

  const tweedDarkMat = new THREE.MeshStandardMaterial({
    map: createTweedFabricTexture('#252834', '#bfc5d0', '#484d5e'),
    roughness: 0.88
  });
  const tweedBrownMat = new THREE.MeshStandardMaterial({
    map: createTweedFabricTexture('#5a3b26', '#c9a684', '#3b2416'),
    roughness: 0.88
  });
  const tweedEmeraldMat = new THREE.MeshStandardMaterial({
    map: createTweedFabricTexture('#195838', '#529c72', '#0f3822'),
    roughness: 0.85
  });
  const denimTrouserMat = new THREE.MeshStandardMaterial({
    map: createTweedFabricTexture('#303848', '#68748a', '#212734'),
    roughness: 0.9
  });
  const actors = {};

  /**
   * Handcrafted stop-motion puppet face builder (expressive big white eyes with dark pupils,
   * prominent rosy clay nose, sculpted ears, curly wool hair tufts, optional thick glasses & shaggy beard).
   */
  function addPuppetHead(parent, y, {
    glasses = false,
    hairColor = 0x5c3a24,
    beardColor = null,
    noseScale = 1.0,
    headScale = 1.0
  } = {}) {
    const hGroup = new THREE.Group();
    hGroup.position.y = y;
    hGroup.scale.setScalar(headScale);

    // Expressive slightly elongated clay puppet head
    const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.135, 16, 14), skinMat);
    cranium.scale.set(0.92, 1.15, 0.94);
    hGroup.add(cranium);

    // Sculpted protruding puppet ears
    [-0.125, 0.125].forEach((ex) => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 8), skinMat);
      ear.scale.set(0.6, 1.15, 0.8);
      ear.position.set(ex, 0.0, 0.0);
      hGroup.add(ear);
    });

    // Big expressive white eyes + dark pupils + arched sculpted brows + optional thick dark spectacles!
    const browMat = new THREE.MeshStandardMaterial({ color: hairColor, roughness: 0.9 });
    [-1, 1].forEach((side) => {
      const ex = side * 0.044;
      const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.028, 12, 10), eyeWhiteMat);
      sclera.scale.set(1, 1.12, 0.65);
      sclera.position.set(ex, 0.036, 0.112);
      const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.013, 8, 8), eyeMat);
      pupil.position.set(ex, 0.036, 0.132);
      const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.012, 0.042, 4, 8), browMat);
      brow.rotation.z = Math.PI / 2 + side * -0.18;
      brow.position.set(ex, 0.075, 0.118);
      hGroup.add(sclera, pupil, brow);

      if (glasses) {
        const rim = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.008, 6, 14), bootMat);
        rim.position.set(ex, 0.036, 0.13);
        hGroup.add(rim);
      }
    });
    if (glasses) {
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.01, 0.01), bootMat);
      bridge.position.set(0, 0.038, 0.132);
      hGroup.add(bridge);
    }

    // Signature stop-motion prominent rosy sculpted clay nose!
    const nose = new THREE.Mesh(new THREE.CapsuleGeometry(0.028 * noseScale, 0.045 * noseScale, 8, 12), rosyNoseMat);
    nose.rotation.x = 0.25;
    nose.position.set(0, -0.005, 0.138);
    hGroup.add(nose);

    // Wild curly wool hair tufts peeking out on both sides!
    const hairMat = new THREE.MeshStandardMaterial({ color: hairColor, roughness: 0.95 });
    [-1, 1].forEach((side) => {
      for (let t = 0; t < 4; t++) {
        const tuft = new THREE.Mesh(new THREE.SphereGeometry(0.038 + (t % 2) * 0.012, 8, 8), hairMat);
        tuft.position.set(side * (0.125 + (t % 2) * 0.032), 0.05 - t * 0.035, -0.02 + (t % 3) * 0.025);
        hGroup.add(tuft);
      }
    });

    // Optional shaggy wool beard & mustache clusters
    if (beardColor !== null) {
      const bMat = new THREE.MeshStandardMaterial({ color: beardColor, roughness: 0.95 });
      for (let k = -2; k <= 2; k++) {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(0.044 - Math.abs(k) * 0.004, 8, 8), bMat);
        puff.position.set(k * 0.038, -0.075 - (2 - Math.abs(k)) * 0.02, 0.095 - Math.abs(k) * 0.015);
        hGroup.add(puff);
      }
      const chinBeard = new THREE.Mesh(new THREE.ConeGeometry(0.088, 0.17, 10), bMat);
      chinBeard.rotation.x = Math.PI;
      chinBeard.position.set(0, -0.15, 0.075);
      hGroup.add(chinBeard);
    }

    parent.add(hGroup);
    return hGroup;
  }

  /**
   * Builds slender puppet legs with rolled trouser cuffs, white knitted socks & laced ankle boots!
   */
  function addPuppetLegs(parent, trouserMat, scale = 1.0) {
    const legs = new THREE.Group();
    legs.scale.setScalar(scale);
    [-0.078, 0.078].forEach((lx) => {
      // Thick-soled laced dark-leather ankle boot
      const bootSole = new THREE.Mesh(new THREE.BoxGeometry(0.092, 0.035, 0.165), bootMat);
      bootSole.position.set(lx, 0.018, 0.03);
      const bootUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.052, 0.13, 10), bootMat);
      bootUpper.position.set(lx, 0.095, 0.005);
      // White knitted sock peeking above boot
      const sock = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.038, 0.12, 10), whiteSockMat);
      sock.position.set(lx, 0.2, 0);
      // Slender puppet shin + rolled trouser cuff + tweed trouser leg
      const trouser = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.054, 0.24, 10), trouserMat);
      trouser.position.set(lx, 0.37, 0);
      const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.056, 0.018, 6, 12), trouserMat);
      cuff.rotation.x = Math.PI / 2;
      cuff.position.set(lx, 0.255, 0);
      legs.add(bootSole, bootUpper, sock, trouser, cuff);
    });
    parent.add(legs);
  }

  // 1. Ebenezer Scrooge (Herringbone tweed Victorian coat with lapels, rolled cuffs, white socks, laced boots, spectacles & brass lantern)
  {
    const fig = new THREE.Group();
    const vestMat = new THREE.MeshStandardMaterial({ color: 0x5c222a, roughness: 0.72 });

    addPuppetLegs(fig, denimTrouserMat, 1.0);

    // Flared tweed coat skirt + tailored torso + wide folded tweed lapels + waistcoat
    const coatSkirt = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 0.34, 14), tweedDarkMat);
    coatSkirt.position.y = 0.56;
    coatSkirt.castShadow = true;
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.14, 0.32, 14), tweedDarkMat);
    torso.position.y = 0.84;
    torso.castShadow = true;
    const waistcoat = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.28, 0.06), vestMat);
    waistcoat.position.set(0, 0.83, 0.13);
    [-1, 1].forEach((side) => {
      const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.24, 0.03), tweedDarkMat);
      lapel.position.set(side * 0.095, 0.88, 0.148);
      lapel.rotation.z = side * -0.26;
      fig.add(lapel);
    });
    for (let b = 0; b < 3; b++) {
      const btn = new THREE.Mesh(new THREE.SphereGeometry(0.014, 6, 6), goldMat);
      btn.position.set(0, 0.75 + b * 0.075, 0.165);
      fig.add(btn);
    }

    // Knitted crimson scarf with hanging tail
    const scarfMat = new THREE.MeshStandardMaterial({ color: 0xb82832, roughness: 0.85 });
    const scarfRing = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.036, 8, 14), scarfMat);
    scarfRing.rotation.x = Math.PI / 2;
    scarfRing.position.y = 1.0;
    const scarfTail = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.28, 0.032), scarfMat);
    scarfTail.position.set(-0.08, 0.84, 0.165);
    scarfTail.rotation.z = 0.12;

    // Slender tweed left arm + cuff + sculpted clay hand
    const leftArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.24, 6, 10), tweedDarkMat);
    leftArm.position.set(-0.205, 0.8, 0.02);
    leftArm.rotation.z = 0.22;
    const leftHand = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), skinMat);
    leftHand.position.set(-0.235, 0.63, 0.04);

    // Expressive handcrafted stop-motion Scrooge head + curly grey hair tufts + thick glasses + Victorian top hat
    addPuppetHead(fig, 1.15, {
      glasses: true,
      hairColor: 0x9aa0aa,
      beardColor: 0x9aa0aa,
      noseScale: 1.18
    });

    const hatMat = new THREE.MeshStandardMaterial({ color: 0x171924, roughness: 0.62 });
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.028, 16), hatMat);
    brim.position.y = 1.29;
    const topHat = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.125, 0.27, 16), hatMat);
    topHat.position.y = 1.43;
    const hatRibbon = new THREE.Mesh(new THREE.CylinderGeometry(0.132, 0.13, 0.042, 16), scarfMat);
    hatRibbon.position.y = 1.33;

    // Articulated right arm holding ornate brass lantern
    const armPivot = new THREE.Group();
    armPivot.position.set(0.205, 0.92, 0);
    const rightArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.24, 6, 10), tweedDarkMat);
    rightArm.position.set(0.03, -0.12, 0.06);
    rightArm.rotation.x = -0.45;
    const rightHand = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), skinMat);
    rightHand.position.set(0.04, -0.24, 0.14);
    const lanternFrame = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.055, 0.16, 6), goldMat);
    lanternFrame.position.set(0.05, -0.36, 0.16);
    const lanternGlow = new THREE.Mesh(
      new THREE.SphereGeometry(0.055, 10, 10),
      new THREE.MeshStandardMaterial({ color: 0xffe594, emissive: 0xffbc42, emissiveIntensity: 1.8 })
    );
    lanternGlow.position.set(0.05, -0.36, 0.16);
    armPivot.add(rightArm, rightHand, lanternFrame, lanternGlow);

    // Gift prop for joyful finale (Act 4)
    const giftProp = new THREE.Group();
    const gBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.26, 0.24, 0.26),
      new THREE.MeshStandardMaterial({ color: 0xd9353c, roughness: 0.42 })
    );
    const gRib1 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.25, 0.05), goldMat);
    const gRib2 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.25, 0.28), goldMat);
    giftProp.add(gBox, gRib1, gRib2);
    giftProp.position.set(0, 0.72, 0.28);
    giftProp.visible = false;

    fig.add(coatSkirt, torso, waistcoat, scarfRing, scarfTail, leftArm, leftHand, brim, topHat, hatRibbon, armPivot, giftProp);
    fig.userData.armPivot = armPivot;
    fig.userData.giftProp = giftProp;
    actors.scrooge = fig;
    stage.add(fig);
  }

  // 2. Ghost of Christmas Past — HOLLOW CRYSTAL-BALL MATERIAL (completely clear & hollow inside, nothing inside!)
  {
    const fig = new THREE.Group();
    const hollowCrystalMat = new THREE.MeshPhysicalMaterial({
      color: 0xeaf6ff,
      emissive: 0x99d6ff,
      emissiveIntensity: 0.14,
      roughness: 0.04,
      metalness: 0.06,
      transmission: 0.92,
      ior: 1.48,
      thickness: 0.06,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04
    });
    const crystalRimMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      emissive: 0xd9f2ff,
      emissiveIntensity: 0.5,
      roughness: 0.06,
      metalness: 0.25,
      transparent: true,
      opacity: 0.62,
      depthWrite: false
    });

    // Hollow crystal-ball head (completely empty inside!)
    const crystalHead = new THREE.Mesh(new THREE.SphereGeometry(0.165, 24, 20), hollowCrystalMat);
    crystalHead.position.y = 1.1;

    // Hollow open-shell flowing crystal gown & bodice (nothing opaque inside!)
    const crystalSkirt = new THREE.Mesh(
      new THREE.CylinderGeometry(0.115, 0.28, 0.68, 22, 1, true),
      hollowCrystalMat
    );
    crystalSkirt.position.y = 0.36;
    const crystalHem = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.012, 8, 24), crystalRimMat);
    crystalHem.rotation.x = Math.PI / 2;
    crystalHem.position.y = 0.02;

    const crystalBodice = new THREE.Mesh(
      new THREE.CylinderGeometry(0.135, 0.115, 0.34, 20, 1, true),
      hollowCrystalMat
    );
    crystalBodice.position.y = 0.82;
    const crystalWaist = new THREE.Mesh(new THREE.TorusGeometry(0.118, 0.014, 8, 20), crystalRimMat);
    crystalWaist.rotation.x = Math.PI / 2;
    crystalWaist.position.y = 0.68;

    // Hollow crystal floating sleeves
    [-1, 1].forEach((side) => {
      const sleeve = new THREE.Mesh(
        new THREE.CylinderGeometry(0.032, 0.055, 0.28, 12, 1, true),
        hollowCrystalMat
      );
      sleeve.position.set(side * 0.19, 0.82, 0.05);
      sleeve.rotation.z = side * -0.45;
      sleeve.rotation.x = -0.32;
      fig.add(sleeve);
    });

    // Delicate crystal halo crown above the hollow crystal head
    const crownRing = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.011, 8, 20), crystalRimMat);
    crownRing.rotation.x = Math.PI / 2;
    crownRing.position.y = 1.32;

    fig.add(crystalHead, crystalSkirt, crystalHem, crystalBodice, crystalWaist, crownRing);
    if (haloTexture) {
      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: haloTexture,
          color: 0xdff4ff,
          transparent: true,
          opacity: 0.42,
          depthWrite: false
        })
      );
      halo.scale.set(0.95, 0.95, 1);
      halo.position.y = 1.1;
      fig.add(halo);
    }
    actors.past = fig;
    stage.add(fig);
  }

  // 3. Ghost of Christmas Present — TRANSLUCENT ICE-CRYSTAL SPIRIT WITH MINIATURE FALLING SNOW INSIDE!
  let presentSnowPoints = null;
  let presentSnowMeta = null;
  {
    const fig = new THREE.Group();
    const presentGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xbaf0de,
      emissive: 0x3da888,
      emissiveIntensity: 0.18,
      roughness: 0.12,
      metalness: 0.06,
      transmission: 0.72,
      ior: 1.38,
      thickness: 0.18,
      transparent: true,
      opacity: 0.44,
      depthWrite: false,
      clearcoat: 0.9
    });
    const frostTrimMat = new THREE.MeshPhysicalMaterial({
      color: 0xf0fbff,
      emissive: 0xbceeff,
      emissiveIntensity: 0.25,
      roughness: 0.28,
      transparent: true,
      opacity: 0.62,
      depthWrite: false
    });

    const robeLower = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.32, 0.62, 20), presentGlassMat);
    robeLower.position.y = 0.31;
    const furHem = new THREE.Mesh(new THREE.TorusGeometry(0.315, 0.032, 8, 22), frostTrimMat);
    furHem.rotation.x = Math.PI / 2;
    furHem.position.y = 0.04;

    const chest = new THREE.Mesh(new THREE.SphereGeometry(0.24, 18, 16), presentGlassMat);
    chest.scale.set(1.06, 1.15, 0.96);
    chest.position.y = 0.72;

    const furCollar = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.042, 8, 18), frostTrimMat);
    furCollar.rotation.x = Math.PI / 2;
    furCollar.position.y = 0.96;

    const headSphere = new THREE.Mesh(new THREE.SphereGeometry(0.155, 18, 16), presentGlassMat);
    headSphere.position.y = 1.14;

    const lArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.052, 0.24, 6, 10), presentGlassMat);
    lArm.position.set(-0.27, 0.74, 0.03);
    lArm.rotation.z = 0.28;

    const rArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.052, 0.24, 6, 10), presentGlassMat);
    rArm.position.set(0.27, 0.86, 0.06);
    rArm.rotation.z = -0.85;

    const torch = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.32, 10), goldMat);
    torch.rotation.x = Math.PI;
    torch.position.set(0.39, 1.06, 0.12);
    const torchFlame = new THREE.Mesh(
      new THREE.SphereGeometry(0.072, 10, 10),
      new THREE.MeshStandardMaterial({ color: 0xffe47a, emissive: 0xffa630, emissiveIntensity: 2.0 })
    );
    torchFlame.scale.y = 1.4;
    torchFlame.position.set(0.39, 1.25, 0.12);

    const hollyCrown = new THREE.Mesh(
      new THREE.TorusGeometry(0.145, 0.026, 8, 18),
      new THREE.MeshStandardMaterial({ color: 0x39b872, transparent: true, opacity: 0.78, roughness: 0.35 })
    );
    hollyCrown.rotation.x = Math.PI / 2;
    hollyCrown.position.y = 1.28;
    for (let b = 0; b < 5; b++) {
      const ba = (b / 5) * Math.PI * 2;
      const berry = new THREE.Mesh(
        new THREE.SphereGeometry(0.02, 6, 6),
        new THREE.MeshStandardMaterial({ color: 0xe63946, emissive: 0x7a121a, emissiveIntensity: 0.4 })
      );
      berry.position.set(Math.cos(ba) * 0.15, 1.29, Math.sin(ba) * 0.15);
      fig.add(berry);
    }

    // Miniature falling snowflakes drifting INSIDE the translucent Present Spirit!
    const snowCount = 72;
    const snowPos = new Float32Array(snowCount * 3);
    presentSnowMeta = [];
    for (let i = 0; i < snowCount; i++) {
      const y = 0.08 + Math.random() * 1.12;
      const maxR = y > 0.96 ? 0.11 : y > 0.56 ? 0.19 : 0.14 + (1 - y / 0.62) * 0.13;
      const r = Math.random() * maxR;
      const a = Math.random() * Math.PI * 2;
      snowPos[i * 3] = Math.cos(a) * r;
      snowPos[i * 3 + 1] = y;
      snowPos[i * 3 + 2] = Math.sin(a) * r;
      presentSnowMeta.push({
        baseAngle: a,
        radius: r,
        speed: 0.16 + Math.random() * 0.22,
        sway: 0.8 + Math.random() * 1.6,
        phase: Math.random() * Math.PI * 2
      });
    }
    const snowGeo = new THREE.BufferGeometry();
    snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
    const snowMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.042,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    presentSnowPoints = new THREE.Points(snowGeo, snowMat);
    fig.add(presentSnowPoints);

    fig.add(robeLower, furHem, chest, furCollar, headSphere, lArm, rArm, torch, torchFlame, hollyCrown);
    actors.present = fig;
    stage.add(fig);
  }

  // 4. Ghost of Christmas Yet to Come — GHOSTLY TRANSLUCENT CRYSTAL SPIRIT WITH TWINKLING STARLIGHT INSIDE!
  let futureStarPoints = null;
  let futureStarMeta = null;
  const futureInnerShards = [];
  {
    const fig = new THREE.Group();
    const ghostlyCrystalMat = new THREE.MeshPhysicalMaterial({
      color: 0x7b92ff,
      emissive: 0x222e7a,
      emissiveIntensity: 0.36,
      roughness: 0.07,
      metalness: 0.12,
      transmission: 0.78,
      ior: 1.52,
      thickness: 0.16,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05
    });

    const lowerCloak = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.31, 0.78, 20), ghostlyCrystalMat);
    lowerCloak.position.y = 0.4;
    const shoulderMantle = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.46, 20), ghostlyCrystalMat);
    shoulderMantle.position.y = 0.92;
    const hoodOuter = new THREE.Mesh(new THREE.SphereGeometry(0.175, 18, 16), ghostlyCrystalMat);
    hoodOuter.scale.set(1, 1.18, 1.18);
    hoodOuter.position.set(0, 1.17, -0.02);

    const spiritEyeMat = new THREE.MeshStandardMaterial({
      color: 0xc8e8ff,
      emissive: 0x7ec4ff,
      emissiveIntensity: 2.2
    });
    [-0.038, 0.038].forEach((ex) => {
      const se = new THREE.Mesh(new THREE.SphereGeometry(0.015, 8, 8), spiritEyeMat);
      se.position.set(ex, 1.16, 0.135);
      fig.add(se);
    });

    const pointSleeve = new THREE.Mesh(new THREE.ConeGeometry(0.088, 0.4, 14), ghostlyCrystalMat);
    pointSleeve.rotation.x = Math.PI / 2 - 0.15;
    pointSleeve.position.set(-0.18, 0.88, 0.16);
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.058, 12, 12), spiritEyeMat);
    orb.position.set(-0.22, 0.88, 0.35);

    // Twinkling starlight points floating INSIDE the ghostly crystal Future Spirit!
    const starCount = 64;
    const starPos = new Float32Array(starCount * 3);
    const starCol = new Float32Array(starCount * 3);
    futureStarMeta = [];
    const palette = [
      new THREE.Color(0xfff1a8),
      new THREE.Color(0x9be2ff),
      new THREE.Color(0xd7b8ff),
      new THREE.Color(0xffffff)
    ];
    for (let i = 0; i < starCount; i++) {
      const y = 0.12 + Math.random() * 1.12;
      const maxR = y > 1.0 ? 0.1 : y > 0.72 ? 0.16 : 0.12 + (1 - y / 0.78) * 0.13;
      const r = Math.random() * maxR;
      const a = Math.random() * Math.PI * 2;
      starPos[i * 3] = Math.cos(a) * r;
      starPos[i * 3 + 1] = y;
      starPos[i * 3 + 2] = Math.sin(a) * r;
      const c = palette[i % palette.length];
      starCol[i * 3] = c.r;
      starCol[i * 3 + 1] = c.g;
      starCol[i * 3 + 2] = c.b;
      futureStarMeta.push({
        baseX: starPos[i * 3],
        baseY: y,
        baseZ: starPos[i * 3 + 2],
        phase: Math.random() * Math.PI * 2,
        speed: 1.0 + Math.random() * 1.8
      });
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));
    const starPointsMat = new THREE.PointsMaterial({
      size: 0.048,
      vertexColors: true,
      transparent: true,
      opacity: 0.96,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    futureStarPoints = new THREE.Points(starGeo, starPointsMat);
    fig.add(futureStarPoints);

    // 5 tiny glowing crystal star-octahedrons suspended inside the ghostly torso!
    const shardMat = new THREE.MeshStandardMaterial({
      color: 0xfff0a6,
      emissive: 0xffe070,
      emissiveIntensity: 2.2,
      roughness: 0.1
    });
    [
      [0, 0.56, 0.02, 0.036],
      [-0.07, 0.78, -0.02, 0.028],
      [0.08, 0.42, 0.05, 0.03],
      [0.02, 0.96, 0.01, 0.025],
      [-0.05, 0.3, -0.04, 0.026]
    ].forEach(([sx, sy, sz, sr], idx) => {
      const shard = new THREE.Mesh(new THREE.OctahedronGeometry(sr, 0), shardMat);
      shard.position.set(sx, sy, sz);
      fig.add(shard);
      futureInnerShards.push({ mesh: shard, baseY: sy, phase: idx * 1.4 });
    });

    fig.add(lowerCloak, shoulderMantle, hoodOuter, pointSleeve, orb);
    actors.future = fig;
    stage.add(fig);
  }

  // 5. Bob Cratchit & Tiny Tim (Handcrafted tweed-jacket father & little puppet boy with socks, laced boots & wooden crutch)
  if (includeTinytim) {
    const fig = new THREE.Group();

    // Bob Cratchit
    const bob = new THREE.Group();
    bob.position.x = -0.2;
    addPuppetLegs(bob, denimTrouserMat, 0.88);
    const bobCoat = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.18, 0.42, 14), tweedBrownMat);
    bobCoat.position.y = 0.62;
    bobCoat.castShadow = true;
    const bobScarf = new THREE.Mesh(
      new THREE.TorusGeometry(0.115, 0.036, 8, 14),
      new THREE.MeshStandardMaterial({ color: 0xd43840, roughness: 0.82 })
    );
    bobScarf.rotation.x = Math.PI / 2;
    bobScarf.position.y = 0.84;
    addPuppetHead(bob, 0.99, { hairColor: 0x5c3a22, beardColor: null, noseScale: 1.05, headScale: 0.92 });
    const bobCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.122, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5),
      tweedDarkMat
    );
    bobCap.position.y = 1.06;
    const bobArmL = new THREE.Mesh(new THREE.CapsuleGeometry(0.036, 0.2, 6, 8), tweedBrownMat);
    bobArmL.position.set(-0.165, 0.68, 0);
    bobArmL.rotation.z = 0.22;
    const bobArmR = new THREE.Mesh(new THREE.CapsuleGeometry(0.036, 0.2, 6, 8), tweedBrownMat);
    bobArmR.position.set(0.165, 0.64, 0.04);
    bobArmR.rotation.z = -0.35;
    bob.add(bobCoat, bobScarf, bobCap, bobArmL, bobArmR);

    // Tiny Tim (cute miniature stop-motion puppet boy with white socks, laced boots, tweed coat & crutch)
    const tim = new THREE.Group();
    tim.position.set(0.24, 0, 0.08);
    addPuppetLegs(tim, denimTrouserMat, 0.62);
    const timCoat = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.135, 0.3, 12), tweedEmeraldMat);
    timCoat.position.y = 0.44;
    timCoat.castShadow = true;
    const timScarf = new THREE.Mesh(
      new THREE.TorusGeometry(0.085, 0.026, 8, 12),
      new THREE.MeshStandardMaterial({ color: 0xf4c85b, roughness: 0.82 })
    );
    timScarf.rotation.x = Math.PI / 2;
    timScarf.position.y = 0.59;
    addPuppetHead(tim, 0.72, { hairColor: 0x7a4e2c, beardColor: null, noseScale: 0.85, headScale: 0.74 });
    const timCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.098, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55),
      new THREE.MeshStandardMaterial({ color: 0xc9353c, roughness: 0.82 })
    );
    timCap.position.y = 0.77;
    const timPom = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 8), whiteFurMat);
    timPom.position.y = 0.88;
    const crutchStick = new THREE.Mesh(
      new THREE.CylinderGeometry(0.014, 0.012, 0.48, 6),
      new THREE.MeshStandardMaterial({ color: 0x8f5932 })
    );
    crutchStick.position.set(0.14, 0.24, 0.02);
    crutchStick.rotation.z = -0.1;
    const crutchTop = new THREE.Mesh(
      new THREE.BoxGeometry(0.09, 0.025, 0.03),
      new THREE.MeshStandardMaterial({ color: 0x6b3e1f })
    );
    crutchTop.position.set(0.12, 0.48, 0.02);
    tim.add(timCoat, timScarf, timCap, timPom, crutchStick, crutchTop);

    fig.add(bob, tim);
    actors.tinytim = fig;
    stage.add(fig);
  }

  // Story Scene Props (appear during specific acts of the 3D play)
  const propsGroup = new THREE.Group();
  stage.add(propsGroup);

  // Prop 1: Scrooge's counting desk + gold coin stack (Act 0)
  const deskProp = new THREE.Group();
  const deskTop = new THREE.Mesh(
    new THREE.BoxGeometry(0.82, 0.08, 0.5),
    new THREE.MeshStandardMaterial({ color: 0x5c3419, roughness: 0.7 })
  );
  deskTop.position.y = 0.55;
  const deskLeg = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.52, 0.38),
    new THREE.MeshStandardMaterial({ color: 0x452510, roughness: 0.8 })
  );
  deskLeg.position.y = 0.26;
  const coins = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.12, 0.14, 12),
    new THREE.MeshStandardMaterial({ color: 0xffd147, metalness: 0.85, roughness: 0.2 })
  );
  coins.position.set(0.18, 0.66, 0.05);
  const ledger = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.05, 0.32),
    new THREE.MeshStandardMaterial({ color: 0xfff3d4 })
  );
  ledger.position.set(-0.15, 0.62, 0);
  deskProp.add(deskLeg, deskTop, coins, ledger);
  deskProp.visible = false;
  propsGroup.add(deskProp);

  // Prop 2: Memory Tree of Christmas Past (Act 1)
  const memoryTreeProp = createFairyPineTree({ height: 1.35, radius: 0.48, layers: 3, decorated: true });
  memoryTreeProp.visible = false;
  propsGroup.add(memoryTreeProp);

  // Prop 3: Festive Dinner Table & Christmas Pudding (Act 2)
  const feastProp = new THREE.Group();
  const fTable = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 0.55, 0.08, 16),
    new THREE.MeshStandardMaterial({ color: 0xfff5e4, roughness: 0.5 })
  );
  fTable.position.y = 0.52;
  const fPed = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1, 0.16, 0.5, 10),
    new THREE.MeshStandardMaterial({ color: 0x6b3e22 })
  );
  fPed.position.y = 0.25;
  const pudding = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 12, 10),
    new THREE.MeshStandardMaterial({ color: 0x5c2e16, roughness: 0.6 })
  );
  pudding.position.y = 0.64;
  const puddingIcing = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.45),
    new THREE.MeshStandardMaterial({ color: 0xfff8ee })
  );
  puddingIcing.position.y = 0.67;
  feastProp.add(fPed, fTable, pudding, puddingIcing);
  feastProp.visible = false;
  propsGroup.add(feastProp);

  // Prop 4: Somber Future Stone & Cold Lantern (Act 3)
  const futureProp = new THREE.Group();
  const stone = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.82, 0.18),
    new THREE.MeshStandardMaterial({ color: 0x454d66, roughness: 0.9 })
  );
  stone.position.y = 0.41;
  const snowTop = new THREE.Mesh(
    new THREE.BoxGeometry(0.58, 0.1, 0.22),
    new THREE.MeshStandardMaterial({ color: 0xdce8ff })
  );
  snowTop.position.y = 0.84;
  futureProp.add(stone, snowTop);
  futureProp.visible = false;
  propsGroup.add(futureProp);

  // Stage Spotlight highlighting the active scene
  const spotLight = new THREE.PointLight(0xffd578, 0, 7.5, 1.4);
  spotLight.position.set(0, 2.5, 0.5);
  stage.add(spotLight);

  if (onInteract) {
    Object.entries(actors).forEach(([key, fig]) => {
      tagInteractive(fig, onInteract(key));
    });
  }

  // Idle resting positions around the circle
  const idleOffsets = {
    scrooge: new THREE.Vector3(-1.45, 0, -0.25),
    past: new THREE.Vector3(-0.75, 0, -0.95),
    present: new THREE.Vector3(0.15, 0, -1.05),
    future: new THREE.Vector3(1.05, 0, -0.82),
    tinytim: new THREE.Vector3(1.42, 0, 0.15)
  };
  const idleRots = {
    scrooge: 0.45,
    past: 0.2,
    present: 0,
    future: -0.25,
    tinytim: -0.5
  };

  Object.entries(actors).forEach(([k, fig]) => {
    fig.position.copy(idleOffsets[k]);
    fig.rotation.y = idleRots[k];
  });

  const ACT_DURATION = 7.8;
  const TOTAL_ACTS = CAROL_ACT_NARRATIONS.length;

  const playState = {
    playing: false,
    timer: 0,
    act: 0,
    onActChange: null,
    onComplete: null
  };

  function startPlay({ onActChange = null, onComplete = null } = {}) {
    playState.playing = true;
    playState.timer = 0;
    playState.act = -1;
    playState.onActChange = onActChange;
    playState.onComplete = onComplete;
  }

  function stopPlay() {
    playState.playing = false;
    deskProp.visible = false;
    memoryTreeProp.visible = false;
    feastProp.visible = false;
    futureProp.visible = false;
    actors.scrooge.userData.giftProp.visible = false;
    spotLight.intensity = 0;
    Object.entries(actors).forEach(([k, fig]) => {
      fig.scale.setScalar(1);
    });
  }

  function setPose(actor, x, y, z, ry) {
    if (!actor) return;
    actor.position.lerp(new THREE.Vector3(x, y, z), 0.12);
    actor.rotation.y += (ry - actor.rotation.y) * 0.12;
  }

  function update(dt, elapsed) {
    // Animate miniature falling snow INSIDE Present Spirit
    if (presentSnowPoints && presentSnowMeta) {
      const posAttr = presentSnowPoints.geometry.attributes.position;
      for (let i = 0; i < presentSnowMeta.length; i++) {
        const m = presentSnowMeta[i];
        let y = posAttr.getY(i) - dt * m.speed;
        if (y < 0.06) y = 1.2;
        const maxR = y > 0.96 ? 0.1 : y > 0.56 ? 0.18 : 0.13 + (1 - y / 0.62) * 0.12;
        const r = Math.min(m.radius, maxR);
        const ang = m.baseAngle + Math.sin(elapsed * m.sway + m.phase) * 0.45;
        posAttr.setXYZ(i, Math.cos(ang) * r, y, Math.sin(ang) * r);
      }
      posAttr.needsUpdate = true;
    }

    // Animate twinkling starlight motes & crystal star-shards INSIDE Future Spirit
    if (futureStarPoints && futureStarMeta) {
      const posAttr = futureStarPoints.geometry.attributes.position;
      for (let i = 0; i < futureStarMeta.length; i++) {
        const m = futureStarMeta[i];
        const driftY = Math.sin(elapsed * m.speed + m.phase) * 0.04;
        const driftX = Math.cos(elapsed * (m.speed * 0.7) + m.phase) * 0.018;
        posAttr.setXYZ(i, m.baseX + driftX, m.baseY + driftY, m.baseZ);
      }
      posAttr.needsUpdate = true;
      futureStarPoints.material.opacity = 0.72 + Math.sin(elapsed * 4.2) * 0.24;
    }
    for (const s of futureInnerShards) {
      s.mesh.rotation.y = elapsed * 1.6 + s.phase;
      s.mesh.rotation.x = elapsed * 1.1 + s.phase;
      s.mesh.position.y = s.baseY + Math.sin(elapsed * 2.4 + s.phase) * 0.03;
      const pulse = 0.75 + 0.35 * Math.sin(elapsed * 4.5 + s.phase);
      s.mesh.scale.setScalar(pulse);
    }

    if (!playState.playing) {
      // Gentle idle animation in their home spots
      Object.entries(actors).forEach(([k, fig], idx) => {
        fig.position.lerp(
          new THREE.Vector3(
            idleOffsets[k].x,
            idleOffsets[k].y + Math.sin(elapsed * 2.0 + idx * 1.1) * 0.035,
            idleOffsets[k].z
          ),
          0.1
        );
        fig.rotation.y += (idleRots[k] - fig.rotation.y) * 0.1;
        fig.rotation.x *= 0.88;
      });
      return;
    }

    playState.timer += dt;
    const act = Math.min(TOTAL_ACTS - 1, Math.floor(playState.timer / ACT_DURATION));
    if (act !== playState.act) {
      playState.act = act;
      if (playState.onActChange) {
        const actInfo = CAROL_ACT_NARRATIONS[act];
        playState.onActChange(act, actInfo.shortLabel, TOTAL_ACTS, actInfo);
      }
    }

    if (playState.timer >= ACT_DURATION * TOTAL_ACTS) {
      stopPlay();
      if (playState.onComplete) playState.onComplete();
      return;
    }

    // Hide all props then enable current act prop
    deskProp.visible = act === 0;
    memoryTreeProp.visible = act === 1;
    feastProp.visible = act === 2;
    futureProp.visible = act === 3;
    actors.scrooge.userData.giftProp.visible = act === 4;

    if (act === 0) {
      // Scrooge hunched counting coins at desk
      spotLight.color.setHex(0x88a8ff);
      spotLight.intensity = 2.6;
      deskProp.position.set(0.25, 0, 0.25);
      setPose(actors.scrooge, -0.35, 0, 0.25, 1.35);
      actors.scrooge.rotation.x = 0.16;
      actors.scrooge.userData.armPivot.rotation.x = Math.sin(elapsed * 6) * 0.25;
      // Spirits wait in background shadow
      setPose(actors.past, -1.25, 0.08, -1.1, 0.2);
      setPose(actors.present, 0, 0.08, -1.2, 0);
      setPose(actors.future, 1.25, 0.08, -1.1, -0.2);
      if (actors.tinytim) setPose(actors.tinytim, 1.5, 0, 0.2, -0.6);
    } else if (act === 1) {
      // Ghost of Christmas Past glides down with glowing memory tree
      spotLight.color.setHex(0xffe082);
      spotLight.intensity = 3.8;
      memoryTreeProp.position.set(0.55, 0, -0.1);
      memoryTreeProp.rotation.y = elapsed * 0.7;
      setPose(actors.past, -0.05, 0.15 + Math.sin(elapsed * 3) * 0.08, 0.25, 0.4);
      setPose(actors.scrooge, -0.78, 0, 0.4, 1.1);
      actors.scrooge.rotation.x = -0.05;
      actors.scrooge.userData.armPivot.rotation.x = -0.6 + Math.sin(elapsed * 2.5) * 0.15;
    } else if (act === 2) {
      // Ghost of Christmas Present brings warm feast & Tiny Tim celebrates
      spotLight.color.setHex(0x74eba2);
      spotLight.intensity = 3.6;
      feastProp.position.set(0, 0, 0.25);
      setPose(actors.present, -0.78, 0, -0.1, 0.6);
      setPose(actors.scrooge, -0.95, 0, 0.55, 0.9);
      actors.scrooge.rotation.x = 0;
      if (actors.tinytim) {
        setPose(actors.tinytim, 0.75, Math.abs(Math.sin(elapsed * 5)) * 0.12, 0.35, -0.8);
      }
      setPose(actors.past, -1.45, 0.05, -0.95, 0.3);
    } else if (act === 3) {
      // Ghost of Christmas Yet to Come points to cold stone; Scrooge drops in remorse
      spotLight.color.setHex(0x638dff);
      spotLight.intensity = 3.2;
      futureProp.position.set(0.65, 0, -0.15);
      setPose(actors.future, 0.05, 0.05, 0.15, -0.8);
      setPose(actors.scrooge, -0.68, -0.18, 0.38, 1.1);
      actors.scrooge.rotation.x = 0.42;
      if (actors.tinytim) setPose(actors.tinytim, 1.45, 0, 0.35, -0.7);
    } else if (act === 4) {
      // Joyful Christmas morning! Scrooge hops with a giant gift, all celebrate!
      spotLight.color.setHex(0xffda73);
      spotLight.intensity = 4.6;
      const hop = Math.abs(Math.sin(elapsed * 6.2)) * 0.22;
      setPose(actors.scrooge, -0.25, hop, 0.45, Math.sin(elapsed * 2) * 0.4);
      actors.scrooge.rotation.x = 0;
      actors.scrooge.userData.armPivot.rotation.x = -1.3 + Math.sin(elapsed * 8) * 0.4;
      setPose(actors.past, -1.1, 0.12 + Math.abs(Math.sin(elapsed * 4 + 1)) * 0.12, -0.2, 0.5);
      setPose(actors.present, 0.35, Math.abs(Math.sin(elapsed * 4 + 2)) * 0.12, -0.35, -0.2);
      setPose(actors.future, 1.15, Math.abs(Math.sin(elapsed * 4 + 3)) * 0.1, -0.3, -0.6);
      if (actors.tinytim) {
        setPose(actors.tinytim, 0.65, Math.abs(Math.sin(elapsed * 6.5)) * 0.2, 0.5, -0.5);
      }
    }
  }

  return {
    stage,
    actors,
    playState,
    startPlay,
    stopPlay,
    update
  };
}
