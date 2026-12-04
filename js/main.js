// MGP skills mini-pack: fan-spread plant food for Mega Gatling Pea,
// seashooter_mgp ally plant-food link, gatling_mgp Gatling hologram squad.
// Hologram/material code adapted from MegaElementalGatling mod (v1.35.32).

export async function setup(ctx) {
  const PACK_VERSION = "1.9.2"; // keep in sync with pack.json
  const logAt = (level, message) => {
    try { ctx.log[level]?.(message); } catch { /* ignore */ }
  };

  function safeWrapMethod(ctxRef, options) {
    const { target, methodName } = options || {};
    let fn;
    try { fn = target?.[methodName]; } catch { fn = undefined; }
    if (typeof fn !== "function") {
      logAt("warn", `wrapMethod skipped (not a function): ${String(methodName)}`);
      return;
    }
    return ctxRef.unsafe.hooks.wrapMethod(options);
  }

  const engine = ctx.unsafe?.engine ?? {};
  const Plant = engine.getClassByName?.("Plant");
  const PeashooterPlant = engine.getClassByName?.("PeashooterPlant");
  const MegaGatlingPeaPlant = engine.getClassByName?.("MegaGatlingPeaPlant");
  const GatlingPeaPlant =
    engine.getModuleExport?.("chunks:///_virtual/GatlingPea.ts", "GatlingPeaPlant") ??
    engine.getClassByName?.("GatlingPeaPlant") ??
    engine.getClassByName?.("GatlingPea");
  const SeashooterPlant =
    engine.getModuleExport?.("chunks:///_virtual/Seashooter.ts", "SeashooterPlant") ??
    engine.getClassByName?.("SeashooterPlant");
  const SkyshooterPlant = engine.getClassByName?.("SkyshooterPlant");
  const PrimalPeashooterPlant =
    engine.getModuleExport?.("chunks:///_virtual/PrimalPeashooter.ts", "PrimalPeashooterPlant") ??
    engine.getClassByName?.("PrimalPeashooterPlant") ??
    engine.getClassByName?.("PrimalPeashooter");
  const SnowPeaPlant = engine.getClassByName?.("SnowPeaPlant");
  const SplitPeaPlant = engine.getClassByName?.("SplitPeaPlant");
  const PeaPodPlant =
    engine.getModuleExport?.("chunks:///_virtual/PeaPod.ts", "PeaPodPlant") ??
    engine.getClassByName?.("PeaPodPlant") ??
    engine.getClassByName?.("PeaPod");

  const cc = engine.getCc?.() ?? {};
  const Vec2 = cc.Vec2;
  const Vec3 = cc.Vec3;
  const Vec4 = cc.Vec4;
  const Material = cc.Material;
  const tween = cc.tween;

  const getEngineModuleExport = (modulePath, exportName) =>
    typeof engine.getModuleExport === "function"
      ? engine.getModuleExport(modulePath, exportName)
      : null;
  const instantiatePooly = getEngineModuleExport("chunks:///_virtual/NodePools.ts", "instantiatePooly");
  const destroyPooly = getEngineModuleExport("chunks:///_virtual/NodePools.ts", "destroyPooly");
  const nodePools = getEngineModuleExport("chunks:///_virtual/NodePools.ts", "NodePools");
  const plants = getEngineModuleExport("chunks:///_virtual/Plants.ts", "plants");
  const Square = getEngineModuleExport("chunks:///_virtual/Square.ts", "Square");
  const materialRes = getEngineModuleExport("chunks:///_virtual/Materials.ts", "materialRes");
  const LevelPlay = getEngineModuleExport("chunks:///_virtual/levelController.ts", "LevelPlay");
  const jalapenoUtils = getEngineModuleExport("chunks:///_virtual/Jalapeno.ts", "jalapeno");
  const sounds = getEngineModuleExport("chunks:///_virtual/SoundRescourses.ts", "sounds");
  const PlantFoodCount = getEngineModuleExport("chunks:///_virtual/PlantFoodCount.ts", "PlantFoodCount");
  const SandBoxLevelSettingWindow =
    getEngineModuleExport("chunks:///_virtual/SandBoxLevelSettingWindow.ts", "SandBoxLevelSettingWindow");
  const LnC = getEngineModuleExport("chunks:///_virtual/LnC.ts", "LnC");
  const Color = cc.Color;
  const Sprite = cc.Sprite;
  const AnimationComponent = cc.AnimationComponent;
  const FirePeashooterPlant =
    engine.getClassByName?.("FirePeashooterPlant") ??
    engine.getClassByName?.("FirePeaPlant") ??
    getEngineModuleExport("chunks:///_virtual/FirePeashooter.ts", "FirePeashooterPlant");
  const GooPeashooterPlant =
    getEngineModuleExport?.("chunks:///_virtual/GooPeashooter.ts", "GooPeashooterPlant") ??
    engine.getClassByName?.("GooPeashooterPlant") ??
    engine.getClassByName?.("PoisonPeashooterPlant");
  const ShadowPeashooterPlant =
    engine.getModuleExport?.("chunks:///_virtual/ShadowPeashooter.ts", "ShadowPeashooterPlant") ??
    engine.getClassByName?.("ShadowPeashooterPlant") ??
    engine.getClassByName?.("ShadowPeashooter");
  const ElectricPeashooterPlant =
    engine.getModuleExport?.("chunks:///_virtual/ElectricPeashooter.ts", "ElectricPeashooter") ??
    engine.getClassByName?.("ElectricPeashooter");
  const SnapPeaPlant =
    engine.getModuleExport?.("chunks:///_virtual/SnapPea.ts", "SnapPeaPlant") ??
    engine.getClassByName?.("SnapPeaPlant") ??
    engine.getClassByName?.("SnapPea");
  const ChomperPlant = engine.getClassByName?.("ChomperPlant");
  const ToadstoolPlant =
    engine.getModuleExport?.("chunks:///_virtual/Toadstool.ts", "ToadstoolPlant") ??
    engine.getClassByName?.("ToadstoolPlant");
  const ThreepeaterPlant =
    engine.getModuleExport?.("chunks:///_virtual/Threepeater.ts", "ThreepeaterPlant") ??
    engine.getClassByName?.("ThreepeaterPlant") ??
    engine.getClassByName?.("Threepeater");
  const PeaCommandoPlant =
    engine.getModuleExport?.("chunks:///_virtual/PeaCommando.ts", "PeaCommandoPlant") ??
    engine.getClassByName?.("PeaCommandoPlant") ??
    engine.getClassByName?.("PeaCommando");
  const RepeaterPlant =
    engine.getModuleExport?.("chunks:///_virtual/Repeater.ts", "RepeaterPlant") ??
    engine.getClassByName?.("RepeaterPlant") ??
    engine.getClassByName?.("Repeater");
  const PrjFunctions = getEngineModuleExport("chunks:///_virtual/Projectiles.ts", "PrjFunctions");
  const CharacterType = getEngineModuleExport("chunks:///_virtual/Character.ts", "CharacterType");

  const rawPeashooterShoot = PeashooterPlant?.prototype?._shoot;
  const nativePeashooterShoot = function (...args) {
    return rawPeashooterShoot.apply(this, args);
  };

  const isAlive = (plant) => {
    if (!plant || plant.dead) return false;
    return typeof plant.isAlive !== "function" || plant.isAlive();
  };

  const MEGA_PLANTFOOD_PEA_COUNT = 150;

const MEGA_PLANTFOOD_SPREAD_DEGREES = 15;
const MEGA_PLANTFOOD_SPREAD_SLOTS = 15;
const CAMO_PLANTFOOD_PEA_COUNT = MEGA_PLANTFOOD_PEA_COUNT;
const CAMO_PLANTFOOD_BURST_DURATION = 2;
const CAMO_HOLOGRAM_PLANTFOOD_PEA_COUNT = 100; // salvos per hologram (x3 peas = 300)
// v1.1.6: 幻影弹幕节奏由"剩余salvos/剩余PF时间"驱动。本体 PF 总时长 =
// 准备动画(FoodStart,仅未 gunup 的首次)+ 2秒弹药倒计时(原生 tween 恒
// 为2秒,foodEnd 同步结束,无尾巴)。固定节奏必然对不齐:快了空射,慢了
// 打不完。每发本体弹药递减把剩余窗口收敛到 2s×剩余比例,首次PF自动更长。
const CAMO_HOLOGRAM_COUNTDOWN_SEC = 2; // native foodShooting countdown duration
const CAMO_HOLOGRAM_OUTLINE_SCALE = 1.03;
const CAMO_HOLOGRAM_FADE_DURATION = 0.36;
const CAMO_HOLOGRAM_FADE_RISE = 14;
const CAMO_HOLOGRAM_CORE_COLOR = Object.freeze([92, 196, 232, 166]);
const CAMO_HOLOGRAM_OUTLINE_COLOR = Object.freeze([86, 230, 255, 72]);
const CAMO_HOLOGRAM_FADE_COLOR = Object.freeze([190, 255, 255]);
const CAMO_HOLOGRAM_CORE_ADD_COLOR = Object.freeze([0.02, 0.1, 0.16, 1]);
const CAMO_HOLOGRAM_OUTLINE_ADD_COLOR = Object.freeze([
  0.08,
  0.62,
  0.92,
  1,
]);
const CAMO_HOLOGRAM_CORE_HOLO = 0;
const CAMO_HOLOGRAM_OUTLINE_HOLO = 1;
const CAMO_HOLOGRAM_CORE_SATURATION = -0.35;
const CAMO_HOLOGRAM_CORE_CONTRAST = 0.12;
const CAMO_HOLOGRAM_OUTLINE_ALPHA_MIN = 0.18;
// v1.5.4: green pea dropped — flame peas only, for consistent damage.
const NATIVE_GATLING_PLANTFOOD_PROJECTILE_TYPES = Object.freeze([
  "pea_flame_yellow",
  "pea_flame_blue",
]);

function snapshotColor(color) {
  if (!color) {
    return null;
  }

  return {
    r: color.r,
    g: color.g,
    b: color.b,
    a: color.a,
  };
}

function copyColor(ctx, rgba) {
  const cc = ctx.unsafe.engine.getCc?.();
  const Color = cc?.Color;
  return typeof Color === "function" ? new Color(...rgba) : null;
}

function getPlantfoodScatterAngleDegrees(shotIndex) {
  // Centre first, then alternate upward/downward while expanding to the two
  // edges. Repeating this 15-shot pattern gives every plant-food path the
  // same stable fan.
  const sequenceIndex = shotIndex % MEGA_PLANTFOOD_SPREAD_SLOTS;
  const offset =
    sequenceIndex === 0
      ? 0
      : Math.ceil(sequenceIndex / 2) * (sequenceIndex % 2 === 1 ? 1 : -1);
  const maximumOffset = (MEGA_PLANTFOOD_SPREAD_SLOTS - 1) / 2;
  return (offset / maximumOffset) * MEGA_PLANTFOOD_SPREAD_DEGREES;
}

function getRandomPlantfoodScatterAngleDegrees() {
  return (
    (Math.random() * 2 - 1) * MEGA_PLANTFOOD_SPREAD_DEGREES
  );
}

function makePlantfoodScatterDirectionAtAngle(Vec2, angleDegrees) {
  if (typeof Vec2 !== "function") {
    return null;
  }

  const angle = (angleDegrees * Math.PI) / 180;

  return new Vec2(Math.cos(angle), Math.sin(angle));
}

function makePlantfoodScatterDirection(Vec2, shotIndex) {
  return makePlantfoodScatterDirectionAtAngle(
    Vec2,
    getPlantfoodScatterAngleDegrees(shotIndex),
  );
}

function chooseNativeGatlingPlantfoodProjectile() {
  const projectileIndex = Math.floor(
    Math.random() * NATIVE_GATLING_PLANTFOOD_PROJECTILE_TYPES.length,
  );
  return NATIVE_GATLING_PLANTFOOD_PROJECTILE_TYPES[projectileIndex];
}

  const loadCurrentCamoHologramDisplayPrefab = async () => {
    if (
      typeof instantiatePooly !== "function" ||
      typeof destroyPooly !== "function" ||
      typeof nodePools?.clearAll !== "function" ||
      typeof plants?.getPlantsInCard !== "function" ||
      typeof plants?.unloadPlantsInCard !== "function" ||
      typeof Vec3 !== "function"
    ) {
      throw new Error("native hologram display runtime is unavailable");
    }
    // The default call loads both DIS and PLANT once and preserves the shared
    // Plants cache. Passing `true` here can replace that cache with DIS-only
    // resources and break later real-plant spawning.
    const displayResources = await plants.getPlantsInCard(60);
    const displayPrefab = displayResources?.plantDIS ?? null;
    if (!displayPrefab) {
      throw new Error("native Gatling display prefab is unavailable");
    }
    return displayPrefab;
  };

  const camoPlantfoodBursts = new WeakMap();
  const activeCamoPlantfoodBursts = new Set();

  const canContinueCamoPlantfoodBurst = (plant, state) =>
    state?.active === true &&
    camoPlantfoodBursts.get(plant) === state &&
    plant?.fooding === true &&
    isAlive(plant);

  const logCamoHologramShotError = (plant, state, error) => {
    if (canContinueCamoPlantfoodBurst(plant, state)) {
      ctx.log.error(`gatling_mgp hologram shot failed: ${error}`);
    }
  };

  const isCamoHologramSquareUsable = (square) => {
    if (!square) {
      return false;
    }
    if (typeof square.isInLawn === "function") {
      try {
        return square.isInLawn() === true;
      } catch {
        return false;
      }
    }
    const laneIndex = Number(square.lIndex);
    const columnIndex = Number(square.cIndex);
    return (
      Number.isInteger(laneIndex) &&
      Number.isInteger(columnIndex) &&
      laneIndex >= 0 &&
      laneIndex <= 4 &&
      columnIndex >= 0 &&
      columnIndex <= 8
    );
  };

  const getCamoHologramSquares = (plant) => {
    const sourceSquare = plant?.plantInLnC;
    if (!isCamoHologramSquareUsable(sourceSquare)) {
      return [];
    }
    const used = new Set([sourceSquare]);
    const chooseSquare = (candidates) => {
      for (const candidate of candidates) {
        if (isCamoHologramSquareUsable(candidate) && !used.has(candidate)) {
          used.add(candidate);
          return candidate;
        }
      }
      return null;
    };

    // Prefer the two adjacent lanes. At the top/bottom map edge, put the
    // missing projection in front of/behind the real Gatling respectively.
    const upperOrFront = chooseSquare([
      sourceSquare.upper,
      sourceSquare.righter,
      sourceSquare.lefter,
      sourceSquare.lower,
    ]);
    const lowerOrBack = chooseSquare([
      sourceSquare.lower,
      sourceSquare.lefter,
      sourceSquare.righter,
      sourceSquare.upper,
    ]);
    return [upperOrFront, lowerOrBack].filter(Boolean);
  };

  const captureNodePosition = (node) => {
    const source = node?.position;
    return {
      x: Number.isFinite(Number(source?.x)) ? Number(source.x) : 0,
      y: Number.isFinite(Number(source?.y)) ? Number(source.y) : 0,
      z: Number.isFinite(Number(source?.z)) ? Number(source.z) : 0,
    };
  };

  const applyNodeLocalPosition = (node, position) => {
    try {
      if (typeof node?.setPosition === "function") {
        node.setPosition(position.x, position.y, position.z);
      } else if (node) {
        node.position = new Vec3(position.x, position.y, position.z);
      }
    } catch {
    }
  };

  const captureNodeScale = (node) => {
    const source = node?.scale;
    return {
      x: Number.isFinite(Number(source?.x)) ? Number(source.x) : 1,
      y: Number.isFinite(Number(source?.y)) ? Number(source.y) : 1,
      z: Number.isFinite(Number(source?.z)) ? Number(source.z) : 1,
    };
  };

  const applyNodeScale = (node, scale, multiplier = 1) => {
    const next = new Vec3(
      scale.x * multiplier,
      scale.y * multiplier,
      scale.z,
    );
    try {
      if (typeof node?.setScale === "function") {
        node.setScale(next);
      } else if (node) {
        node.scale = next;
      }
    } catch {
    }
  };

  const applyNodeScaleFactors = (node, scale, xMultiplier, yMultiplier) => {
    const next = new Vec3(
      scale.x * xMultiplier,
      scale.y * yMultiplier,
      scale.z,
    );
    try {
      if (typeof node?.setScale === "function") {
        node.setScale(next);
      } else if (node) {
        node.scale = next;
      }
    } catch {
    }
  };

  const getCamoHologramNodeComponents = (node) => {
    const components = [];
    const addComponents = (values) => {
      if (!Array.isArray(values)) {
        return;
      }
      values.forEach((component) => {
        if (component && !components.includes(component)) {
          components.push(component);
        }
      });
    };
    try {
      addComponents(node?.components);
    } catch {
    }
    try {
      addComponents(node?._components);
    } catch {
    }
    if (
      typeof Component === "function" &&
      typeof node?.getComponents === "function"
    ) {
      try {
        addComponents(node.getComponents(Component));
      } catch {
      }
    }
    return components;
  };

  const getCamoHologramComponent = (node, typeOrName) => {
    if (!node || !typeOrName || typeof node.getComponent !== "function") {
      return null;
    }
    try {
      return node.getComponent(typeOrName) ?? null;
    } catch {
      return null;
    }
  };

  const isCamoHologramController = (component) =>
    Boolean(
      component &&
        typeof component.playAnimation === "function" &&
        typeof component.playIdle === "function",
    );

  const resolveCamoHologramController = (node) => {
    const directCandidates = [
      typeof AnimationController === "function"
        ? getCamoHologramComponent(node, AnimationController)
        : null,
      getCamoHologramComponent(node, "AnimationController"),
      getCamoHologramComponent(node, "a97bbP1jrpAOKueZ/Uiwdhb"),
    ];
    return (
      directCandidates.find(isCamoHologramController) ??
      getCamoHologramNodeComponents(node).find(
        isCamoHologramController,
      ) ??
      null
    );
  };

  const isCamoHologramArmatureDisplay = (component) =>
    Boolean(
      component &&
        typeof component.playAnimation === "function" &&
        typeof component.armature === "function",
    );

  const getCamoHologramBodyNode = (node) => {
    try {
      const body = node?.getChildByName?.("Body");
      if (body) {
        return body;
      }
    } catch {
    }
    try {
      return (
        (Array.isArray(node?.children)
          ? node.children.find((child) => child?.name === "Body")
          : null) ?? null
      );
    } catch {
      return null;
    }
  };

  const resolveCamoHologramArmatureDisplay = (node, controller) => {
    try {
      const controllerDisplay = controller?.db ?? controller?._db;
      if (isCamoHologramArmatureDisplay(controllerDisplay)) {
        return controllerDisplay;
      }
    } catch {
    }

    const body = getCamoHologramBodyNode(node);
    const directCandidates = [
      typeof ArmatureDisplay === "function"
        ? getCamoHologramComponent(body, ArmatureDisplay)
        : null,
      getCamoHologramComponent(body, "dragonBones.ArmatureDisplay"),
      getCamoHologramComponent(body, "ArmatureDisplay"),
    ];
    const directDisplay = directCandidates.find(
      isCamoHologramArmatureDisplay,
    );
    if (directDisplay) {
      return directDisplay;
    }
    const scannedDisplay = getCamoHologramNodeComponents(body).find(
      isCamoHologramArmatureDisplay,
    );
    if (scannedDisplay) {
      return scannedDisplay;
    }
    if (
      typeof ArmatureDisplay === "function" &&
      typeof node?.getComponentsInChildren === "function"
    ) {
      try {
        return (
          node
            .getComponentsInChildren(ArmatureDisplay)
            ?.find(isCamoHologramArmatureDisplay) ?? null
        );
      } catch {
      }
    }
    return null;
  };

  const setCamoHologramMaterialUniform = (material, name, value) => {
    const pass = material?.passes?.[0];
    if (!pass || typeof pass.getHandle !== "function") {
      throw new Error("hologram material pass is unavailable");
    }
    const handle = pass.getHandle(name);
    if (handle !== null && handle !== undefined) {
      pass.setUniform?.(handle, value);
    }
  };

  const createCamoHologramMaterial = ({
    addColor,
    contrast = 0,
    holo,
    holoAlphaMin = 0,
    saturation = 0,
  }) => {
    if (
      typeof Material !== "function" ||
      typeof Vec4 !== "function" ||
      !materialRes?.addColorEffect
    ) {
      throw new Error("hologram material runtime is unavailable");
    }
    const material = new Material();
    try {
      material.initialize({
        effectAsset: materialRes.addColorEffect,
        defines: { USE_TEXTURE: true },
      });
      setCamoHologramMaterialUniform(
        material,
        "addColor",
        new Vec4(...addColor),
      );
      setCamoHologramMaterialUniform(material, "chillColor", 0);
      setCamoHologramMaterialUniform(material, "saturation", saturation);
      setCamoHologramMaterialUniform(material, "contrast", contrast);
      setCamoHologramMaterialUniform(material, "holo", holo);
      setCamoHologramMaterialUniform(material, "holoAMin", holoAlphaMin);
      setCamoHologramMaterialUniform(material, "HighRed", 0);
      setCamoHologramMaterialUniform(material, "TotalRGB", 0);
      return material;
    } catch (error) {
      try {
        material.destroy?.();
      } catch {
      }
      throw error;
    }
  };

  const restoreCamoHologramLayer = (layer) => {
    if (!layer || layer.restored === true) {
      return;
    }
    layer.restored = true;
    try {
      layer.controller?.playIdle?.();
    } catch {
    }
    try {
      if (typeof layer.controller?.setTimeScale === "function") {
        layer.controller.setTimeScale(layer.controllerTimeScale ?? 1);
      }
      layer.controller.timeScale = layer.controllerTimeScale ?? 1;
    } catch {
    }
    try {
      if (layer.armatureDisplay) {
        layer.armatureDisplay.timeScale = layer.armatureTimeScale ?? 1;
        layer.armatureDisplay.customMaterial =
          layer.originalCustomMaterial ?? null;
        const restoredColor = layer.originalColor
          ? copyColor(ctx, [
              layer.originalColor.r,
              layer.originalColor.g,
              layer.originalColor.b,
              layer.originalColor.a,
            ])
          : copyColor(ctx, DEFAULT_COLOR);
        if (restoredColor) {
          layer.armatureDisplay.color = restoredColor;
        }
      }
    } catch {
    }
    applyNodeScale(layer.node, layer.originalScale);
    applyNodeLocalPosition(layer.node, layer.originalPosition);
    try {
      layer.material?.destroy?.();
    } catch {
    }
    try {
      destroyPooly(layer.node);
    } catch {
    }
  };

  const createCamoHologramLayer = ({
    parent,
    displayPrefab,
    color,
    addColor,
    contrast,
    holo,
    holoAlphaMin,
    saturation,
    scaleMultiplier,
  }) => {
    let layer = null;
    let node = null;
    let material = null;
    let originalPosition = null;
    let stage = "instantiate";
    try {
      node = instantiatePooly(displayPrefab);
      if (!node) {
        throw new Error("Gatling hologram display instantiation returned no node");
      }
      originalPosition = captureNodePosition(node);
      stage = "attach";
      node.active = false;
      node.parent = parent;
      applyNodeLocalPosition(node, { x: 0, y: 0, z: 0 });
      try {
        if (
          typeof node.setLayerWithAllChildren === "function" &&
          Number.isFinite(Number(parent?.layer))
        ) {
          node.setLayerWithAllChildren(Number(parent.layer));
        }
      } catch {
      }
      node.active = true;
      stage = "controller";
      const controller = resolveCamoHologramController(node);
      stage = "armature";
      const armatureDisplay = resolveCamoHologramArmatureDisplay(
        node,
        controller,
      );
      if (!armatureDisplay) {
        throw new Error("Gatling hologram ArmatureDisplay is unavailable");
      }
      const originalScale = captureNodeScale(node);
      const displayColor = copyColor(ctx, color);
      layer = {
        node,
        controller,
        armatureDisplay,
        material: null,
        originalScale,
        originalPosition,
        originalColor: snapshotColor(armatureDisplay.color),
        originalCustomMaterial: armatureDisplay.customMaterial ?? null,
        controllerTimeScale: Number(controller?.timeScale) || 1,
        armatureTimeScale: Number(armatureDisplay.timeScale) || 1,
        displayColor: snapshotColor(displayColor),
        displayPosition: captureNodePosition(node),
        scaleMultiplier,
        restored: false,
      };
      applyNodeScale(node, originalScale, scaleMultiplier);
      if (displayColor) {
        armatureDisplay.color = displayColor;
      }
      stage = "material";
      try {
        material = createCamoHologramMaterial({
          addColor,
          contrast,
          holo,
          holoAlphaMin,
          saturation,
        });
        armatureDisplay.customMaterial = material;
        layer.material = material;
      } catch (error) {
        try {
          material?.destroy?.();
        } catch {
        }
        material = null;
        layer.material = null;
        try {
          armatureDisplay.customMaterial =
            layer.originalCustomMaterial ?? null;
        } catch {
        }
        ctx.log.error(
          `camouflage hologram material fallback [material]: ${error}`,
        );
      }
      stage = "animation";
      try {
        controller?.setTimeScale?.(1);
      } catch {
      }
      try {
        if (controller) {
          controller.timeScale = 1;
        }
      } catch {
      }
      try {
        armatureDisplay.timeScale = 1;
      } catch {
      }
      let playedByController = false;
      if (typeof controller?.playAnimation === "function") {
        try {
          controller.playAnimation("Food", Infinity, 0, 1);
          playedByController = true;
        } catch {
        }
      }
      if (!playedByController) {
        armatureDisplay.playAnimation("Food", Infinity);
      }
      return layer;
    } catch (error) {
      if (layer) {
        restoreCamoHologramLayer(layer);
      } else {
        try {
          material?.destroy?.();
        } catch {
        }
        try {
          if (node) {
            if (originalPosition) {
              applyNodeLocalPosition(node, originalPosition);
            }
            destroyPooly(node);
          }
        } catch {
        }
      }
      throw new Error(`[${stage}] ${error}`);
    }
  };

  const createCamoHologramShotContext = (plant, square) => {
    const sourceBase =
      plant?.plantInLnC?.plantPoint?.worldPosition ??
      plant?.node?.worldPosition;
    const sourceMuzzle = plant?.peaSpawnpoint?.worldPosition;
    const targetBase =
      square?.plantPoint?.worldPosition ?? square?.node?.worldPosition;
    if (
      !Number.isFinite(Number(sourceMuzzle?.x)) ||
      !Number.isFinite(Number(sourceMuzzle?.y)) ||
      !Number.isFinite(Number(targetBase?.x)) ||
      !Number.isFinite(Number(targetBase?.y)) ||
      !square?.inLane?.prjLayer
    ) {
      throw new Error("Gatling hologram muzzle position is unavailable");
    }
    const sourceX = Number(sourceBase?.x);
    const sourceY = Number(sourceBase?.y);
    const offsetX = Number.isFinite(sourceX)
      ? Number(sourceMuzzle.x) - sourceX
      : 0;
    const offsetY = Number.isFinite(sourceY)
      ? Number(sourceMuzzle.y) - sourceY
      : 0;
    const spawnpoint = {
      worldPosition: new Vec3(
        Number(targetBase.x) + offsetX,
        Number(targetBase.y) + offsetY,
        Number(targetBase.z) || Number(sourceMuzzle.z) || 0,
      ),
    };
    const floorY = Number(square?.inLane?.floorY);
    const context = Object.create(plant);
    Object.defineProperties(context, {
      inLane: {
        configurable: true,
        value: square?.inLane ?? plant?.inLane,
        writable: true,
      },
      inLnC: {
        configurable: true,
        value: square,
        writable: true,
      },
      peaSpawnpoint: {
        configurable: true,
        value: spawnpoint,
        writable: true,
      },
      worldPositionY: {
        configurable: true,
        value: Number.isFinite(floorY) ? floorY : Number(targetBase.y),
        writable: true,
      },
    });
    return { context, spawnpoint };
  };

  const restoreCamoHologram = (hologram) => {
    if (!hologram || hologram.restored === true) {
      return;
    }
    hologram.restored = true;
    restoreCamoHologramLayer(hologram.core);
    restoreCamoHologramLayer(hologram.outline);
  };

  const createCamoHologram = (plant, square, displayPrefab) => {
    const parent = square?.plantPoint;
    if (!parent) {
      throw new Error(
        "[attach] Gatling hologram target display parent is unavailable",
      );
    }
    let outline = null;
    let core = null;
    try {
      outline = createCamoHologramLayer({
        parent,
        displayPrefab,
        color: CAMO_HOLOGRAM_OUTLINE_COLOR,
        addColor: CAMO_HOLOGRAM_OUTLINE_ADD_COLOR,
        holo: CAMO_HOLOGRAM_OUTLINE_HOLO,
        holoAlphaMin: CAMO_HOLOGRAM_OUTLINE_ALPHA_MIN,
        scaleMultiplier: CAMO_HOLOGRAM_OUTLINE_SCALE,
      });
      core = createCamoHologramLayer({
        parent,
        displayPrefab,
        color: CAMO_HOLOGRAM_CORE_COLOR,
        addColor: CAMO_HOLOGRAM_CORE_ADD_COLOR,
        contrast: CAMO_HOLOGRAM_CORE_CONTRAST,
        holo: CAMO_HOLOGRAM_CORE_HOLO,
        saturation: CAMO_HOLOGRAM_CORE_SATURATION,
        scaleMultiplier: 1,
      });
      let shot;
      try {
        shot = createCamoHologramShotContext(plant, square);
      } catch (error) {
        throw new Error(`[shot-context] ${error}`);
      }
      return {
        square,
        outline,
        core,
        shotContext: shot.context,
        spawnpoint: shot.spawnpoint,
        fired: 0,
        restored: false,
      };
    } catch (error) {
      restoreCamoHologramLayer(core);
      restoreCamoHologramLayer(outline);
      throw error;
    }
  };

  const createCamoHologramSquad = (plant, displayPrefab) => {
    if (!displayPrefab) {
      throw new Error(
        "[resource] current-level Gatling hologram display prefab is unavailable",
      );
    }
    const squares = getCamoHologramSquares(plant);
    if (squares.length !== 2) {
      throw new Error(
        "[target-selection] two distinct Gatling hologram squares are unavailable",
      );
    }
    const holograms = [];
    try {
      squares.forEach((square) => {
        holograms.push(
          createCamoHologram(plant, square, displayPrefab),
        );
      });
      return holograms;
    } catch (error) {
      holograms.forEach(restoreCamoHologram);
      throw error;
    }
  };

  const restoreCamoHologramSquad = (state) => {
    const holograms = Array.isArray(state?.holograms)
      ? state.holograms.splice(0)
      : [];
    holograms.forEach(restoreCamoHologram);
  };

  const applyCamoHologramFadeLayer = (layer, progress) => {
    if (!layer || layer.restored === true) {
      return;
    }
    const clamped = Math.max(0, Math.min(1, Number(progress) || 0));
    const sourceColor = layer.displayColor ?? snapshotColor(
      layer.armatureDisplay?.color,
    );
    if (sourceColor && layer.armatureDisplay) {
      const colorMix = Math.min(1, clamped * 1.6);
      const fadedColor = copyColor(ctx, [
        Math.round(
          sourceColor.r +
            (CAMO_HOLOGRAM_FADE_COLOR[0] - sourceColor.r) * colorMix,
        ),
        Math.round(
          sourceColor.g +
            (CAMO_HOLOGRAM_FADE_COLOR[1] - sourceColor.g) * colorMix,
        ),
        Math.round(
          sourceColor.b +
            (CAMO_HOLOGRAM_FADE_COLOR[2] - sourceColor.b) * colorMix,
        ),
        Math.round(sourceColor.a * (1 - clamped)),
      ]);
      if (fadedColor) {
        layer.armatureDisplay.color = fadedColor;
      }
    }
    const displayPosition = layer.displayPosition ?? { x: 0, y: 0, z: 0 };
    applyNodeLocalPosition(layer.node, {
      x: displayPosition.x,
      y: displayPosition.y + CAMO_HOLOGRAM_FADE_RISE * clamped,
      z: displayPosition.z,
    });
    const baseMultiplier = Number(layer.scaleMultiplier) || 1;
    applyNodeScaleFactors(
      layer.node,
      layer.originalScale,
      baseMultiplier * (1 - 0.75 * clamped),
      baseMultiplier * (1 + 0.12 * clamped),
    );
  };

  const applyCamoHologramFade = (state, progress) => {
    for (const hologram of state?.holograms ?? []) {
      applyCamoHologramFadeLayer(hologram.outline, progress);
      applyCamoHologramFadeLayer(hologram.core, progress);
    }
  };

  const forgetCamoPlantfoodBurst = (plant, state) => {
    if (plant && camoPlantfoodBursts.get(plant) === state) {
      camoPlantfoodBursts.delete(plant);
    }
    activeCamoPlantfoodBursts.delete(state);
  };

  const completeCamoHologramFade = (plant, state) => {
    state.fadeTween = null;
    restoreCamoHologramSquad(state);
    forgetCamoPlantfoodBurst(plant, state);
  };

  const startCamoHologramFade = (plant, state) => {
    if (
      typeof tween !== "function" ||
      !Array.isArray(state?.holograms) ||
      state.holograms.length === 0
    ) {
      return false;
    }
    let progress = 0;
    const fade = {};
    Object.defineProperty(fade, "progress", {
      configurable: true,
      enumerable: true,
      get() {
        return progress;
      },
      set(value) {
        progress = Math.max(0, Math.min(1, Number(value) || 0));
        applyCamoHologramFade(state, progress);
      },
    });
    try {
      state.fading = true;
      state.fadeTween = tween(fade)
        .to(
          CAMO_HOLOGRAM_FADE_DURATION,
          { progress: 1 },
          { easing: "quadIn" },
        )
        .call(() => completeCamoHologramFade(plant, state))
        .start();
      return true;
    } catch (error) {
      state.fadeTween = null;
      state.fading = false;
      ctx.log.error(`camouflage hologram fade failed: ${error}`);
      return false;
    }
  };

  const applyCamoHologramArc = (projectile, verticalVelocity) => {
    if (!projectile) {
      return projectile;
    }
    projectile.linearVelocity = new Vec2(8, verticalVelocity);
    const squareHeight = Number(Square?.SquareHeight);
    if (squareHeight > 0) {
      projectile.deceleration = new Vec2(
        0,
        (-Math.sign(verticalVelocity) * Math.pow(verticalVelocity, 2)) /
          (2 * squareHeight),
      );
    }
    return projectile;
  };

  const fireCamoHologramShot = (plant, state, hologram) => {
    const projectileType = chooseNativeGatlingPlantfoodProjectile();
    fireCamoHologramProjectile(
      plant,
      state,
      hologram,
      projectileType,
    );
    const laneIndex = Number(hologram?.square?.lIndex);
    if (Number.isInteger(laneIndex) && laneIndex > 0) {
      fireCamoHologramProjectile(
        plant,
        state,
        hologram,
        projectileType,
        9,
      );
    }
    if (Number.isInteger(laneIndex) && laneIndex < 4) {
      fireCamoHologramProjectile(
        plant,
        state,
        hologram,
        projectileType,
        -9,
      );
    }
  };

  const fireCamoHologramProjectile = (
    plant,
    state,
    hologram,
    projectileType,
    verticalVelocity = 0,
  ) => {
    if (!canContinueCamoPlantfoodBurst(plant, state)) return false;
    try {
      const shot = nativePeashooterShoot.call(
        hologram.shotContext,
        true,
        true,
        projectileType,
        8,
        new Vec2(verticalVelocity === 0 ? 1 : 0, 0),
        hologram.spawnpoint,
      );
      if (verticalVelocity !== 0) {
        if (typeof shot?.then === "function") {
          shot.then(
            (projectile) =>
              canContinueCamoPlantfoodBurst(plant, state)
                ? applyCamoHologramArc(projectile, verticalVelocity)
                : projectile,
          ).catch((error) => logCamoHologramShotError(plant, state, error));
        } else {
          applyCamoHologramArc(shot, verticalVelocity);
        }
      } else {
        shot?.catch?.((error) => logCamoHologramShotError(plant, state, error));
      }
      return true;
    } catch (error) {
      logCamoHologramShotError(plant, state, error);
      return false;
    }
  };

  // ------------------------------------------------------------------
  // 1) Plant food fan spread: Mega Gatling Pea, skyshooter_mgp and
  //    primalpeashooter_mgp share the fixed 15-slot scatter pattern.
  // ------------------------------------------------------------------
  const plantfoodScatterCounts = new WeakMap();
  // skyshooter_mgp, primalpeashooter_mgp, snowpea_mgp, repeater_mgp
  const SCATTER_MGP_IDS = new Set([230, 220, 219, 224]);
  const isScatterTarget = (plant) =>
    plant instanceof MegaGatlingPeaPlant ||
    SCATTER_MGP_IDS.has(Number(plant?.ID));
  const scatterShootWrap = ({ thisArg, args, callNext }) => {
    if (!isScatterTarget(thisArg) || thisArg.fooding !== true) {
      return callNext(...args);
    }
    const shotArgs = Array.from(args);
    const shotIndex = plantfoodScatterCounts.get(thisArg) ?? 0;
    // primalpeashooter_mgp (220) sprays a wider 45-degree fan; the
    // others keep the default spread.
    const spreadScale =
      Number(thisArg?.ID) === 220 ? 22.5 / MEGA_PLANTFOOD_SPREAD_DEGREES : 1;
    const direction = makePlantfoodScatterDirectionAtAngle(
      Vec2,
      getPlantfoodScatterAngleDegrees(shotIndex) * spreadScale,
    );
    if (direction) shotArgs[4] = direction;
    plantfoodScatterCounts.set(thisArg, shotIndex + 1);
    return callNext(...shotArgs);
  };
  safeWrapMethod(ctx, {
    target: PeashooterPlant?.prototype,
    methodName: "_shoot",
    priority: 1000,
    handler: scatterShootWrap,
  });
  safeWrapMethod(ctx, {
    target: SkyshooterPlant?.prototype,
    methodName: "_shoot",
    priority: 1000,
    handler: scatterShootWrap,
  });
  // v1.6.4: no PrimalPeashooterPlant._shoot wrap here — primal instances
  // INHERIT PeashooterPlant._shoot, so the Peashooter wrap above already
  // intercepts them (including the ID-220 22.5-degree wide fan). A second
  // wrap on the primal prototype would fire the scatter handler twice per
  // shot and double-advance the pattern counter. The historical wrap here
  // silently no-op'd for engine versions where the primal class name
  // mismatched; once the class resolved it became an actual double tap.
  const scatterResetWrap = ({ thisArg, args, callNext }) => {
    if (isScatterTarget(thisArg)) plantfoodScatterCounts.delete(thisArg);
    return callNext(...args);
  };
  safeWrapMethod(ctx, {
    target: MegaGatlingPeaPlant?.prototype,
    methodName: "specialPlantFood",
    priority: 1001,
    handler: scatterResetWrap,
  });
  safeWrapMethod(ctx, {
    target: SkyshooterPlant?.prototype,
    methodName: "specialPlantFood",
    priority: 1001,
    handler: scatterResetWrap,
  });
  safeWrapMethod(ctx, {
    target: PrimalPeashooterPlant?.prototype,
    methodName: "specialPlantFood",
    priority: 1001,
    handler: scatterResetWrap,
  });
  safeWrapMethod(ctx, {
    target: SnowPeaPlant?.prototype,
    methodName: "specialPlantFood",
    priority: 1001,
    handler: scatterResetWrap,
  });
  // repeater_mgp (224) joins the fan: its native per-decrement PF pea
  // passes through the same 15-slot scatter pattern above
  safeWrapMethod(ctx, {
    target: RepeaterPlant?.prototype,
    methodName: "specialPlantFood",
    priority: 1001,
    handler: scatterResetWrap,
  });


  // Leftmost square of every lane (board scan helper).
  const leftmostSquaresByLane = () => {
    const lanes = new Map();
    for (const square of Array.from(Square?.getAllLnC?.() ?? [])) {
      const lane = Number(square?.lIndex);
      if (!Number.isInteger(lane)) continue;
      const cur = lanes.get(lane);
      if (!cur || Number(square?.cIndex) < Number(cur?.cIndex)) lanes.set(lane, square);
    }
    return lanes;
  };

  // ------------------------------------------------------------------
  // 2) seashooter_mgp (water form only): plant food links pea plants
  //    anywhere on the lawn. Row-priority picking: start from the 5
  //    nearest; any lane that has peas but none picked swaps in its own
  //    nearest pea, evicting the farthest pick from a lane already
  //    holding multiple picks — every lane with peas gets represented
  //    when quota allows. Equal distance picks randomly.
  // ------------------------------------------------------------------
  const SEASHOOTER_MGP_ID = 228;
  const SEA_LINK_COUNT = 5;
  // All pea plants that can fuse with MGP (bases + every MGP variant,
  // including seashooter_mgp itself for sandbox use) + peanut (110).
  const SEA_LINK_IDS = new Set([
    204, 108, 198, 16, 206, 28, 18, 66, 17, 195, 8, 61, 210, 58, 194, 60, 110,
    217, 218, 219, 220, 221, 222, 223, 224, 225, 226, 227, 228, 229, 230, 231, 232,
  ]);
  let seaLinkDepth = 0;
  const shuffleItems = (items) => {
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.min(i, Math.floor(Math.random() * (i + 1)));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  };
  const linkSeaPlantfood = (plant) => {
    if (seaLinkDepth > 0) return;
    const origin = plant.plantInLnC ?? plant.inLnC;
    if (!Number.isInteger(origin?.lIndex) || !Number.isInteger(origin?.cIndex)) return;
    const entries = [];
    for (const square of Array.from(Square?.getAllLnC?.() ?? [])) {
      if (!Number.isInteger(square?.lIndex) || !Number.isInteger(square?.cIndex)) continue;
      for (const target of square.plantInSquare ?? []) {
        if (target === plant || !SEA_LINK_IDS.has(Number(target.ID))) continue;
        const dLane = square.lIndex - origin.lIndex;
        const dCol = square.cIndex - origin.cIndex;
        entries.push({ target, square, distance: Math.hypot(dLane, dCol) });
      }
    }
    // Shuffle before sorting so equal-distance candidates win randomly.
    shuffleItems(entries);
    entries.sort((a, b) => a.distance - b.distance);
    // Row-priority: start from the nearest 5. Any lane that has pea
    // plants but none picked swaps in its own nearest pea, evicting the
    // farthest pick from a lane that already has multiple peas picked —
    // so every lane with peas ends up represented when quota allows.
    const picked = entries.slice(0, Math.min(SEA_LINK_COUNT, entries.length));
    const rowsWithCandidates = new Set(entries.map((e) => e.square.lIndex));
    const rowCounts = () => {
      const m = new Map();
      for (const e of picked) m.set(e.square.lIndex, (m.get(e.square.lIndex) ?? 0) + 1);
      return m;
    };
    for (let guard = 0; guard < 20; guard++) {
      const counts = rowCounts();
      const emptyRow = [...rowsWithCandidates].find((r) => !counts.has(r));
      if (emptyRow === undefined) break;
      const inPicked = new Set(picked);
      const candidate = entries.find((e) => e.square.lIndex === emptyRow && !inPicked.has(e));
      if (!candidate) break;
      if (picked.length < SEA_LINK_COUNT) {
        picked.push(candidate);
      } else {
        const evictable = picked
          .filter((e) => counts.get(e.square.lIndex) >= 2)
          .sort((a, b) => b.distance - a.distance);
        if (!evictable.length) break;
        picked.splice(picked.indexOf(evictable[0]), 1);
        picked.push(candidate);
      }
      picked.sort((a, b) => a.distance - b.distance);
    }
    let activated = 0;
    for (const { target, square } of picked) {
      if (activated >= SEA_LINK_COUNT) break;
      if (!isAlive(plant) || !isAlive(target) || target.fooding ||
          !target.foodable || target.sheepend || target.leapTween ||
          (target.plantInLnC ?? target.inLnC) !== square ||
          !square.plantInSquare?.includes(target)) continue;
      seaLinkDepth++;
      try {
        if (target.food?.() === true) activated++;
      } catch (error) {
        logAt("warn", `seashooter_mgp linked plant food failed: ${error}`);
      } finally {
        seaLinkDepth--;
      }
    }
    if (activated > 0) logAt("info", `seashooter_mgp plant food linked ${activated} pea plant(s)`);
  };
  safeWrapMethod(ctx, {
    target: SeashooterPlant?.prototype,
    methodName: "specialPlantFood",
    priority: 1000,
    handler({ thisArg, args, callNext }) {
      if (Number(thisArg?.ID) !== SEASHOOTER_MGP_ID || !thisArg?._isSwimming) {
        return callNext(...args);
      }
      const result = callNext(...args);
      try {
        if (thisArg.fooding === true) linkSeaPlantfood(thisArg);
      } catch (error) {
        logAt("warn", `seashooter_mgp link failed: ${error}`);
      }
      return result;
    },
  });

  // ------------------------------------------------------------------
  // 3) gatling_mgp: holographic Gatling Pea squad above/below during PF.
  // ------------------------------------------------------------------
  const GATLING_MGP_ID = 231;
  const stopHologramShotTimer = (state) => {
    if (typeof state?.shotTimer === "function") {
      try { state.shotTimer(); } catch { /* ignore */ }
    }
    if (state) state.shotTimer = null;
  };
  // v1.1.6: adaptive pacing. The tick count per interval is derived from
  // "remaining salvos / remaining PF window", and the window is re-anchored
  // on every native body ammo decrement to 2s * remaining fraction — so the
  // 300 peas per hologram always end exactly when the plant food ends,
  // including the longer first PF (FoodStart prep phase). A hologram that
  // has fired everything switches to Idle so the Food loop can never
  // empty-shoot. 14ms ticks plus fractional debt keep firing smooth
  // through frame drops, catch-up capped to avoid burst dumps.
  const HOLOGRAM_SHOT_INTERVAL_MS = 14;
  const HOLOGRAM_SHOT_MAX_CATCHUP = 3;
  // First-PF prep estimate: time from PF start to the body's "foodStart"
  // frame event. FoodStart animation duration is a close upper bound; the
  // decrement-driven window corrects any error at the first body shot.
  const estimateCamoPrepTime = (plant) => {
    if (plant?.gunned) return 0;
    try {
      const arm = plant?.anmControl?.db?.armature?.();
      const anim = arm?.armatureData?.getAnimation?.("FoodStart");
      const d = Number(anim?.duration);
      if (d > 0 && d < 10) return d;
    } catch { /* ignore */ }
    return 1.2;
  };
  // Called on every native body decrement (~450/s with the 900-count ammo):
  // remaining countdown time is a pure function of the count fraction.
  const syncHologramWindow = (plant) => {
    try {
      const state = camoPlantfoodBursts.get(plant);
      if (!state) return;
      const total = Number(plant?._objdataOwn?.PlantfoodPeaCount) || 0;
      if (total <= 0) return;
      const left = Math.max(
        0,
        Math.min(total, Number(plant?.foodLeftPeaCount ?? plant?._foodLeftPeaCount ?? total)),
      );
      state.holoWindow = CAMO_HOLOGRAM_COUNTDOWN_SEC * (left / total);
    } catch { /* ignore */ }
  };
  const idleCamoHologram = (hologram) => {
    for (const layer of [hologram?.outline, hologram?.core]) {
      if (!layer) continue;
      let idled = false;
      if (typeof layer.controller?.playAnimation === "function") {
        try { layer.controller.playAnimation("Idle", Infinity); idled = true; } catch { /* ignore */ }
      }
      if (!idled) {
        try { layer.armatureDisplay?.playAnimation?.("Idle", Infinity); } catch { /* ignore */ }
      }
    }
  };
  const startHologramShotTimer = (plant, state) => {
    stopHologramShotTimer(state);
    state.holoDebt = 0;
    state.holoWindow =
      estimateCamoPrepTime(plant) + CAMO_HOLOGRAM_COUNTDOWN_SEC + 0.05;
    state.shotTimer = ctx.runtime.setInterval(() => {
      if (!canContinueCamoPlantfoodBurst(plant, state)) {
        stopHologramShotTimer(state);
        return;
      }
      const holograms = state.holograms ?? [];
      const remainingSalvos = holograms.reduce(
        (acc, h) => acc + Math.max(0, CAMO_HOLOGRAM_PLANTFOOD_PEA_COUNT - (h.fired ?? 0)),
        0,
      );
      if (remainingSalvos <= 0) {
        stopHologramShotTimer(state);
        return;
      }
      const windowSec = Math.max(0.03, Number(state.holoWindow) || CAMO_HOLOGRAM_COUNTDOWN_SEC);
      state.holoDebt += (remainingSalvos * HOLOGRAM_SHOT_INTERVAL_MS) / (windowSec * 1000);
      const salvosThisTick = Math.min(Math.floor(state.holoDebt), HOLOGRAM_SHOT_MAX_CATCHUP);
      if (salvosThisTick <= 0) return;
      state.holoDebt -= salvosThisTick;
      for (let s = 0; s < salvosThisTick; s++) {
        for (const hologram of holograms) {
          if ((hologram.fired ?? 0) >= CAMO_HOLOGRAM_PLANTFOOD_PEA_COUNT) continue;
          fireCamoHologramShot(plant, state, hologram);
          hologram.fired = (hologram.fired ?? 0) + 1;
          if (hologram.fired >= CAMO_HOLOGRAM_PLANTFOOD_PEA_COUNT) {
            idleCamoHologram(hologram);
          }
        }
      }
    }, HOLOGRAM_SHOT_INTERVAL_MS, { label: "gatling_mgp hologram shots" });
  };
  safeWrapMethod(ctx, {
    target: GatlingPeaPlant?.prototype,
    methodName: "specialPlantFood",
    priority: 999,
    handler({ thisArg, args, callNext }) {
      if (Number(thisArg?.ID) !== GATLING_MGP_ID) return callNext(...args);
      const result = callNext(...args);
      const previous = camoPlantfoodBursts.get(thisArg);
      if (previous) {
        previous.active = false;
        stopHologramShotTimer(previous);
        restoreCamoHologramSquad(previous);
        forgetCamoPlantfoodBurst(thisArg, previous);
      }
      const state = {
        plant: thisArg,
        active: true,
        fired: 0,
        holograms: [],
        fading: false,
        finishing: false,
        fadeTween: null,
        shotTimer: null,
      };
      camoPlantfoodBursts.set(thisArg, state);
      activeCamoPlantfoodBursts.add(state);
      // Body-ammo bookkeeping for this PF round: the native tween decrements
      // PlantfoodPeaCount ~900 times over 2s regardless of our cap, so thin
      // the salvos out (fire every Nth decrement) to spread 400 peas across
      // the whole window instead of dumping them in the first 0.2s.
      thisArg.__gmpPfBody = { dec: 0, shots: 0 };
      (async () => {
        try {
          const prefab = await loadCurrentCamoHologramDisplayPrefab();
          if (!canContinueCamoPlantfoodBurst(thisArg, camoPlantfoodBursts.get(thisArg))) return;
          state.holograms = createCamoHologramSquad(thisArg, prefab);
          startHologramShotTimer(thisArg, state);
        } catch (error) {
          logAt("warn", `gatling_mgp hologram squad failed: ${error}`);
        }
      })();
      return result;
    },
  });
  // Diff: gatling_mgp plant food fires three straight rows like the
  // real Gatling Pea (own row + ballistic lob into each adjacent row),
  // but keeps the original MGP bullet speed: the native fan branch runs
  // _shoot(false, ...) so PeaSpeedMult (1.7) applies, and _cs_randomize
  // jitters velocity by 0.8~1.2x. The Gatling-Pea branch instead calls
  // _shoot(true, ...) which ignores PeaSpeedMult — that is why the
  // naive isMGP-flip version felt slow. Reimplemented here with the
  // original speed and jitter. Balance (user request): total ammo per
  // plant food is 900, split evenly between this plant and its two
  // holograms — 300 each. The native tween decrements PlantfoodPeaCount
  // ~900 times over the 2s window, so the body thins its salvos to every
  // 15th decrement (60 salvos = 300 peas) to spread the fire across the
  // whole window; the row target rotates so every row gets ~100 peas.
  const gatlingMgpShootThreeRows = (plant) => {
    const od = plant?._objdataOwn ?? {};
    // v1.5.4: green peas dropped — flame peas only, for consistent damage.
    const types = (od.PeaTypesPlantfood ?? ["pea"]).filter((t) => t !== "pea");
    const peaType = (types.length ? types : ["pea_flame_yellow"])[
      Math.floor(Math.random() * (types.length ? types.length : 1))
    ];
    const speedMult = od.PeaSpeedMult ?? 1;
    const jitter = () => 0.8 + 0.4 * Math.random(); // native _cs_randomize
    const wobble = () => 1.2 * (Math.random() - 0.5); // native bodyLinearVelocity jitter
    const squareHeight = Number(Square?.SquareHeight) || 80.77;
    const finish = (p, lobSign) => {
      if (!p) return;
      try {
        if (lobSign === 0) {
          p.linearVelocity = p.linearVelocity?.multiplyScalar?.(jitter());
          p.bodyLinearVelocity = wobble();
        } else {
          const s = jitter();
          const vy = lobSign * 9 * speedMult * s;
          p.linearVelocity = new Vec2(8 * speedMult * s, vy);
          p.deceleration = new Vec2(0, -Math.sign(vy) * Math.pow(vy, 2) / (2 * squareHeight));
          p.bodyLinearVelocity = wobble();
        }
      } catch { /* ignore */ }
    };
    const rows = [0];
    if (plant.lIndex > 0) rows.push(1);
    if (plant.lIndex < 4) rows.push(-1);
    for (let v = 0; v < 5; v++) {
      const row = rows[v % rows.length];
      try {
        if (row === 0) {
          plant._shoot(false, false, peaType, 8, new Vec2(1, 0)).then((p) => finish(p, 0));
        } else {
          plant._shoot(false, false, peaType, 8, new Vec2(1, 0), plant.peaSpawnpoint2).then((p) => finish(p, row));
        }
      } catch { /* ignore */ }
    }
  };
  safeWrapMethod(ctx, {
    target: GatlingPeaPlant?.prototype,
    methodName: "onFoodLeftPeaCountDec",
    priority: 998,
    handler({ thisArg, args, callNext }) {
      if (Number(thisArg?.ID) !== GATLING_MGP_ID || thisArg.fooding !== true) {
        return callNext(...args);
      }
      const body = thisArg.__gmpPfBody;
      try {
        if (!body) {
          gatlingMgpShootThreeRows(thisArg); // no PF bookkeeping: legacy path
        } else {
          body.dec++;
          // Thin across the ~900 native decrements: every 15th, capped at
          // 60 salvos (= 300 peas) so the burst spreads over the full 2s.
          if (body.dec % 15 === 0 && body.shots < 60) {
            body.shots++;
            gatlingMgpShootThreeRows(thisArg);
          }
        }
      } catch (error) {
        logAt("warn", `gatling_mgp three-row salvo failed: ${error}`);
        return callNext(...args);
      }
      try {
        // v1.1.6: re-anchor the hologram firing window to the exact
        // remaining countdown so emission ends when the plant food does.
        syncHologramWindow(thisArg);
      } catch { /* ignore */ }
      return undefined; // native five-direction fan suppressed
    },
  });
  safeWrapMethod(ctx, {
    target: GatlingPeaPlant?.prototype,
    methodName: "specialPlantFoodEnd",
    priority: 999,
    handler({ thisArg, args, callNext }) {
      if (Number(thisArg?.ID) !== GATLING_MGP_ID) return callNext(...args);
      const result = callNext(...args);
      const state = camoPlantfoodBursts.get(thisArg);
      if (state) {
        state.active = false;
        stopHologramShotTimer(state);
        if (!startCamoHologramFade(thisArg, state)) {
          restoreCamoHologramSquad(state);
          forgetCamoPlantfoodBurst(thisArg, state);
        }
      }
      return result;
    },
  });

  // ------------------------------------------------------------------
  // 3b) gatling_mgp aimed side-guns: after the PF UPGRADE the vanilla
  //     gunned normal attack fires the four fixed gunsDirections from
  //     peaSpawnpoint2, and most of those peas miss everything. Instead
  //     of mid-flight homing (tried in v1.2.0 — reads as a different
  //     plant), re-aim each side-gun pea AT FIRE TIME: lock the field's
  //     leftmost zombie and point the direction straight at it, then the
  //     pea flies a normal straight line. No lock -> keep the native
  //     fixed angle.
  //     NOTE: read/replace the direction BEFORE callNext — the engine
  //     mutates the Vec2 in place (normalize + multiplyScalar).
  // ------------------------------------------------------------------
  const leftmostLockableZombie = () => {
    try {
      const pool = typeof ZombiePool?.pool === "function" ? ZombiePool.pool() : [];
      let best = null;
      let bestX = Infinity;
      for (const zombie of pool) {
        if (!zombie || zombie.dead) continue;
        if (zombie.objdataOwn?.IgnoredByHomingThistle || zombie.height_depth > 100) continue;
        const x = zombie._worldPositionX ?? zombie.node?.worldPosition?.x;
        if (typeof x === "number" && x < bestX) {
          bestX = x;
          best = zombie;
        }
      }
      return best;
    } catch {
      return null;
    }
  };
  // Per-plant-lane targeting table [plantLane 0-4][gun 0-3] (gunsDirections
  // order; engine y-axis points UP, so negative-y guns fire visually DOWN):
  //   gun 0 = (1,-1.2) steepest below, 1 = (1,-0.5) shallow below,
  //   gun 2 = (1,0.5) shallow above,  3 = (1,1.2) steepest above.
  //   Default: below-guns own the two lanes under the plant, above-guns
  //   the two over it.
  //   Squeeze: a side with fewer than 2 free lanes pulls outer guns inward
  //   (never crossing the plant row); the released inner gun takes the
  //   plant row. Expand: a side with more than 2 free lanes splits them as
  //   sliding windows (lane1 plant: gun1={2,3,4}, gun0={3,4,5}).
  //   Empty lock -> nearest same-side fallback lane (plant row allowed;
  //   ties break away from the plant row) -> else keep the native angle.
  const buildGunLaneTable = () => {
    const sideSpecs = (free, isUp) => {
      // free: side lanes ascending, plant row excluded
      const F = free.length;
      let outer;
      let inner;
      if (F === 0) {
        outer = null;
        inner = null;
      } else if (F === 1) {
        outer = [free[0]];
        inner = null; // inner gun merges to the plant row
      } else {
        const w = F - 1;
        if (isUp) {
          outer = free.slice(0, w);
          inner = free.slice(1, w + 1);
        } else {
          inner = free.slice(0, w);
          outer = free.slice(1, w + 1);
        }
      }
      return { outer, inner };
    };
    const table = [];
    for (let L = 0; L <= 4; L++) {
      const upFree = [];
      for (let i = L - 1; i >= 0; i--) upFree.unshift(i); // ascending, nearest last
      const downFree = [];
      for (let i = L + 1; i <= 4; i++) downFree.push(i); // ascending, nearest first
      const mk = (spec, Lrow, isUp) => {
        const locked = spec ?? [Lrow];
        const allowedSet = [];
        for (let i = isUp ? 0 : Lrow; i <= (isUp ? Lrow : 4); i++) allowedSet.push(i);
        const rest = allowedSet.filter((x) => !locked.includes(x));
        let fallback = null;
        if (rest.length > 0) {
          const dist = (x) => Math.min(...locked.map((l) => Math.abs(x - l)));
          rest.sort((a, b) => {
            const d = dist(a) - dist(b);
            if (d !== 0) return d;
            return isUp ? a - b : b - a; // tie: prefer away from the plant row
          });
          fallback = rest[0];
        }
        return { lanes: locked, fallback };
      };
      const up = sideSpecs(upFree, true);
      const down = sideSpecs(downFree, false);
      // Engine y-axis points UP: gunsDirections[0]=(1,-1.2) and [1]=(1,-0.5)
      // fire toward lanes BELOW the plant, [2]=(1,0.5) and [3]=(1,1.2)
      // toward lanes ABOVE it. Lock lanes accordingly.
      table.push([
        mk(down.outer, L, false),// gun0 (1,-1.2): steepest, visually lowest
        mk(down.inner, L, false),// gun1 (1,-0.5): shallow, visually lower
        mk(up.inner, L, true),   // gun2 (1,0.5): shallow, visually higher
        mk(up.outer, L, true),   // gun3 (1,1.2): steepest, visually highest
      ]);
    }
    return table;
  };
  const GATLING_GUN_LANE_TABLE = buildGunLaneTable();
  const lockableZombiesInLane = (lane) => {
    try {
      const pool = Square?.getLnC?.(lane, 0)?.inLane?.zombiePool?.() ?? [];
      const out = [];
      for (const zombie of pool) {
        if (!zombie || zombie.dead) continue;
        if (zombie.objdataOwn?.IgnoredByHomingThistle || zombie.height_depth > 100) continue;
        out.push(zombie);
      }
      return out;
    } catch {
      return [];
    }
  };
  const zombieX = (z) => z?._worldPositionX ?? z?.node?.worldPosition?.x;
  const leftmostOf = (zombies) => {
    let best = null;
    let bestX = Infinity;
    for (const z of zombies) {
      const x = zombieX(z);
      if (typeof x === "number" && x < bestX) {
        bestX = x;
        best = z;
      }
    }
    return best;
  };
  const sideGunPool = (spec) => {
    let pool = [];
    for (const lane of spec.lanes) pool.push(...lockableZombiesInLane(lane));
    if (!pool.length && spec.fallback != null) {
      pool = lockableZombiesInLane(spec.fallback);
    }
    return pool;
  };
  // v1.5.4 visual de-overlap: when several side guns resolve onto the same
  // lane they used to stack onto the same leftmost zombie. Group guns by
  // their RESOLVED target lane — the lane of the merged-pool leftmost
  // zombie, counting however the gun got there (direct lock, multi-lane
  // window, or fallback) — rank guns by engine index (asc = visual
  // bottom-up, so 4号 gets priority) and hand out that lane's zombies
  // left-to-right: rank k takes the k-th leftmost. When the lane has fewer
  // zombies than guns in the group, the excess guns still aim at the last
  // (rightmost) zombie but tilt ~5 degrees per excess rank inward (toward
  // the plant's own row) so the trajectories read as parallel streams,
  // not one blob.
  const GATLING_SIDE_GUN_COUNT = 4;
  const GATLING_SIDE_GUN_TILT_DEGREES = 5;
  const sideGunAssignments = (plantLane) => {
    const groups = new Map(); // resolved lane -> { pool, guns }
    for (let gi = 0; gi < GATLING_SIDE_GUN_COUNT; gi++) {
      const spec = GATLING_GUN_LANE_TABLE?.[plantLane]?.[gi];
      if (!spec) continue;
      const merged = sideGunPool(spec);
      if (!merged.length) continue;
      const lane = Number(leftmostOf(merged)?.lIndex);
      if (!Number.isInteger(lane)) continue;
      if (!groups.has(lane)) {
        groups.set(lane, { pool: lockableZombiesInLane(lane), guns: [] });
      }
      groups.get(lane).guns.push(gi);
    }
    const out = new Map();
    for (const { pool, guns } of groups.values()) {
      if (!pool.length) continue;
      pool.sort((a, b) => (zombieX(a) ?? Infinity) - (zombieX(b) ?? Infinity));
      guns.sort((a, b) => a - b);
      guns.forEach((gi, rank) => {
        const excess = rank - (pool.length - 1);
        out.set(gi, {
          zombie: pool[Math.min(rank, pool.length - 1)],
          tiltDeg: excess > 0 ? GATLING_SIDE_GUN_TILT_DEGREES * excess : 0,
        });
      });
    }
    return out;
  };
  const aimGatlingSideGun = (thisArg, args, gunIndex) => {
    const plantLane = Number(thisArg?.lIndex);
    if (!Number.isInteger(plantLane)) return args;
    const assignment = sideGunAssignments(plantLane).get(gunIndex);
    const zombie = assignment?.zombie;
    if (!zombie) return args;
    const sx = args?.[5]?.worldPosition?.x ?? thisArg?.peaSpawnpoint?.worldPosition?.x;
    const sy = thisArg?.worldPositionY ?? thisArg?.worldPosition?.y;
    const tx = zombie._worldPositionX ?? zombie.node?.worldPosition?.x;
    const ty = zombie._worldPositionY ?? zombie.node?.worldPosition?.y;
    if (typeof sx !== "number" || typeof sy !== "number" ||
        typeof tx !== "number" || typeof ty !== "number") return args;
    let dx = tx - sx;
    let dy = ty - sy;
    const tiltDeg = assignment.tiltDeg ?? 0;
    if (tiltDeg > 0 && dy !== 0) {
      // Inward = toward the plant's own row: raise a downward aim, lower an
      // upward one (engine Y points up).
      const rad = ((dy < 0 ? tiltDeg : -tiltDeg) * Math.PI) / 180;
      const cos = Math.cos(rad);
      const sin = Math.sin(rad);
      const rx = dx * cos - dy * sin;
      const ry = dx * sin + dy * cos;
      dx = rx;
      dy = ry;
    }
    const shotArgs = Array.from(args);
    shotArgs[4] = new Vec2(dx, dy);
    return shotArgs;
  };
  safeWrapMethod(ctx, {
    target: PeashooterPlant?.prototype,
    methodName: "_shoot",
    priority: 999,
    handler({ thisArg, args, callNext }) {
      // Identify the side-gun BEFORE callNext: the engine mutates the
      // direction Vec2 in place during the original call.
      let sideGunIndex = -1;
      try {
        if (Number(thisArg?.ID) === GATLING_MGP_ID && thisArg.gunned) {
          const v = args?.[4];
          if (v && typeof v.x === "number" && typeof v.y === "number") {
            sideGunIndex = (thisArg.gunsDirections ?? []).findIndex(
              (d) => Math.abs(d.x - v.x) < 1e-3 && Math.abs(d.y - v.y) < 1e-3,
            );
          }
        }
      } catch { /* ignore */ }
      if (sideGunIndex >= 0) {
        try {
          return callNext(...aimGatlingSideGun(thisArg, args, sideGunIndex));
        } catch { /* fall through to native angle */ }
      }
      return callNext(...args);
    },
  });

  // ------------------------------------------------------------------
  // 4) snowpea_mgp: when plant food starts, freeze every zombie on
  //    screen (Iceberg Lettuce plant-food style, 10s freeze).
  // ------------------------------------------------------------------
  let activeFreezeFlash = null;
  const fadeIceSheets = (sheets) => {
    for (const ice of sheets ?? []) {
      try {
        const bg = ice?.getChildByName?.("bg");
        const face = ice?.getChildByName?.("face")?.getComponent?.(Sprite);
        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          try { if (bg) bg.position = new Vec3(); } catch { /* ignore */ }
          try { destroyPooly(ice); } catch { /* ignore */ }
        };
        if (face && typeof tween === "function") {
          try { tween(face.color).to(1, { a: 0 }).start(); } catch { /* ignore */ }
        }
        if (bg && typeof tween === "function") {
          try {
            tween(bg).to(1, { position: new Vec3(3000, bg.position?.y ?? 0, bg.position?.z ?? 0) })
              .call(finish).start();
            continue;
          } catch { /* fall through */ }
        }
        finish();
      } catch { /* ignore */ }
    }
  };
  const SNOWPEA_MGP_ID = 219;
  // After our freeze expires, chilled zombies must not snap back to full
  // speed — they keep a snow-pea-style chill. Poll the frozen set; once a
  // zombie's freeze has run out (or after a hard timeout in case the
  // freeze timer is not tracked in the native field), hand it a long
  // chill through the native setChill (same path a snow pea hit uses).
  // v1.1.1 buff: chill duration 5s -> 120s.
  const watchFreezeChill = (zombies) => {
    const pending = new Set(zombies);
    if (pending.size === 0) return;
    let elapsed = 0;
    const CHILL_DURATION = 120;
    const timer = ctx.runtime.setInterval(() => {
      elapsed += 0.25;
      let handed = 0;
      for (const z of Array.from(pending)) {
        try {
          const freezeLeft = Number(z?.freeze) || 0;
          if (!z || z.dead) { pending.delete(z); continue; }
          // Hand off while still frozen (<=0.5s left): the chill is
          // already active the moment the freeze visual ends, so the
          // zombie never flashes back to normal tint in between.
          if ((freezeLeft <= 0.5 && elapsed >= 4.0) || elapsed >= 6.5) {
            try { z.setChill?.(CHILL_DURATION); } catch { /* ignore */ }
            pending.delete(z);
            handed++;
          }
        } catch { /* ignore */ }
      }
      if (handed > 0) logAt("info", `snowpea_mgp chill handoff x${handed}`);
      if (pending.size === 0 || elapsed > 30) {
        try { timer?.(); } catch { /* ignore */ }
      }
    }, 250, { label: "snowpea_mgp freeze-chill handoff" });
  };
  safeWrapMethod(ctx, {
    target: SnowPeaPlant?.prototype,
    methodName: "specialPlantFood",
    priority: 999,
    handler({ thisArg, args, callNext }) {
      const result = callNext(...args);
      if (Number(thisArg?.ID) !== SNOWPEA_MGP_ID) return result;
      if (thisArg.__mgpFreezeDone === true) return result;
      try {
        // Raw zombies from ZombiePool — ctx.entities.list returns wrapper
        // objects whose setFreeze/setChill calls silently no-op.
        const zombies = typeof ZombiePool?.pool === "function" ? ZombiePool.pool() : [];
        const frozenOnes = [];
        let frozen = 0;
        for (const zombie of zombies) {
          if (!zombie || zombie.dead) continue;
          try {
            if (zombie.setFreeze?.(5) === true) { frozen++; frozenOnes.push(zombie); }
          } catch { /* ignore */ }
        }
        thisArg.__mgpFreezeDone = true;
        if (frozen > 0) logAt("info", `snowpea_mgp freeze burst froze ${frozen} zombie(s)`);
        watchFreezeChill(frozenOnes);
        // Full-screen freeze tint via the same channel Iceberg Lettuce /
        // Glacier Shroom use (LevelPlay.screenFlashColors), but applied
        // by post-blending into screenFlash.color inside a setScreenColor
        // wrap: that runs exactly once per frame, so a naive interval
        // push would strobe (0/1/2 pushes land per frame at random).
        try {
          if (LevelPlay?.prototype && Color && typeof tween === "function") {
            const screenColor = new Color(140, 205, 255, 0);
            activeFreezeFlash = screenColor;
            tween(screenColor)
              .to(0.5, { a: 110 })
              .delay(1.0)
              .to(0.5, { a: 0 })
              .call(() => { if (activeFreezeFlash === screenColor) activeFreezeFlash = null; })
              .start();
          } else {
            logAt("warn", "snowpea_mgp freeze flash unavailable (LevelPlay/Color/tween missing)");
          }
        } catch (error) {
          logAt("warn", `snowpea_mgp freeze flash failed: ${error}`);
        }
      } catch (error) {
        logAt("warn", `snowpea_mgp freeze burst failed: ${error}`);
      }
      return result;
    },
  });
  // Per-frame applier for the freeze tint (installed once at setup).
  if (LevelPlay?.prototype && typeof LevelPlay.prototype.setScreenColor === "function") {
    safeWrapMethod(ctx, {
      target: LevelPlay.prototype,
      methodName: "setScreenColor",
      priority: 999,
      handler({ thisArg, args, callNext }) {
        const result = callNext(...args);
        try {
          const sc = activeFreezeFlash;
          if (sc && sc.a > 0 && thisArg?.screenFlash) {
            const cur = thisArg.screenFlash.color;
            if (cur) {
              cur.r *= sc.r / 255;
              cur.g *= sc.g / 255;
              cur.b *= sc.b / 255;
              cur.a = Math.min(255, cur.a + sc.a);
            }
          }
        } catch { /* ignore */ }
        return result;
      },
    });
  }
  // Ice sheet: instead of one sheet under itself, snowpea_mgp covers
  // every lane with a slowing ice sheet starting at the leftmost column.
  safeWrapMethod(ctx, {
    target: SnowPeaPlant?.prototype,
    methodName: "specialPlantFood",
    priority: 998,
    handler({ thisArg, args, callNext }) {
      if (Number(thisArg?.ID) !== SNOWPEA_MGP_ID) return callNext(...args);
      const savedPar = thisArg?.snowPeaFoodPar;
      try { thisArg.snowPeaFoodPar = null; } catch { /* ignore */ }
      const result = callNext(...args);
      try { thisArg.snowPeaFoodPar = savedPar; } catch { /* ignore */ }
      try {
        if (thisArg.fooding !== true || !savedPar ||
            typeof instantiatePooly !== "function") return result;
        const spawned = [];
        for (const [lane, square] of leftmostSquaresByLane()) {
          try {
            const layer = square?.inLane?.icetileLayer;
            if (!layer) continue;
            const ice = instantiatePooly(savedPar);
            ice.parent = layer;
            ice.worldPosition = square.node.worldPosition;
            ice.getComponent?.(AnimationComponent)?.play?.();
            spawned.push(ice);
          } catch (error) {
            logAt("warn", `snowpea_mgp ice sheet (lane ${lane}) failed: ${error}`);
          }
        }
        logAt("info", `snowpea_mgp ice sheet x${spawned.length}`);
        // Sheets live until plant food ends (same as the native single
        // sheet), then fade like the native PF-end cleanup. A long
        // fallback timer covers the case where foodEnd never fires.
        try { thisArg.__mgpIceSheets = spawned; } catch { /* ignore */ }
        try {
          ctx.runtime.setTimeout(() => fadeIceSheets(spawned), 30000, { label: "snowpea_mgp ice sheet fallback" });
        } catch (error) {
          logAt("warn", `snowpea_mgp ice sheet fallback failed: ${error}`);
        }
      } catch (error) {
        logAt("warn", `snowpea_mgp ice sheet failed: ${error}`);
      }
      return result;
    },
  });
  safeWrapMethod(ctx, {
    target: SnowPeaPlant?.prototype,
    methodName: "specialPlantFoodEnd",
    priority: 999,
    handler({ thisArg, args, callNext }) {
      const result = callNext(...args);
      if (Number(thisArg?.ID) === SNOWPEA_MGP_ID) {
        thisArg.__mgpFreezeDone = false;
        try {
          if (Array.isArray(thisArg.__mgpIceSheets) && thisArg.__mgpIceSheets.length > 0) {
            fadeIceSheets(thisArg.__mgpIceSheets);
            thisArg.__mgpIceSheets = [];
          }
        } catch (error) {
          logAt("warn", `snowpea_mgp ice sheet end failed: ${error}`);
        }
      }
      return result;
    },
  });

  // ------------------------------------------------------------------
  // 4d) skyshooter_mgp (230): AirRaid-style mouse flight (v1.8.0).
  //    Left-click the plant (or press F) to take off. While airborne the
  //    plane tracks the cursor — the takeoff glide and the exit glide run
  //    at SKY_MGP_MOVE_TIME (1.2s), then the position follows the clamped
  //    cursor with exponential smoothing, re-registering onto squares as
  //    it crosses lane/column bands. A left-click ends the mode: on a
  //    board square the plant glides there and lands (ground) or stays
  //    airborne (water/sky); on the mower strip it hands control to the
  //    escort auto-pilot instead — the plane holds the mower-column hover
  //    spot on the lane whose leftmost live zombie is closest to the
  //    house (half-square hysteresis), lands at the row-3 mower spot when
  //    the board is clear and takes off again on the next threat. In
  //    escort only F returns control to the cursor; ESC/D/right-click
  //    are swallowed. F is bidirectional: takeoff on the ground, guided
  //    landing while following. Other exits: 10s idle, plant food keeps
  //    the mode (movement continues through the barrage), sheep/death.
  //    This replaces the v1.2.x-1.7.x click-to-steer movement mode
  //    (formerly StatTweak's skyMouseFollow/skyEscort toggles, now merged
  //    in unconditionally).
  //    SkyshooterPlant is NOT a SniperPlant subclass, so the protocol
  //    is installed on its prototype ID-guarded and delegates to
  //    SniperPlant's own implementations (JS methods don't check
  //    inheritance). While the mode is active, the native isFloating
  //    recompute (specialPeashooterUpdateEarly) is suppressed so the
  //    forced hover isn't undone; __skyLanding extends that suppression
  //    through the exit glide.
  // ------------------------------------------------------------------
  const SKYSHOOTER_MGP_ID = 230;
  const SKY_MGP_MOVE_TIME = 1.2; // seconds; FloawerPot uses its 2.5s prop
  const SKY_LAND_ROW = 2;        // third row: default mower-hover landing lane
  // Occupied-square landing permission comes from StatTweak's skyOverlap
  // toggle, published at setup (and on every toggle) as
  // window.__stSkyOverlap. Absent mod / absent flag = occupied squares
  // block the landing (the default this mod shipped with since v1.8.0).
  const skyOverlapAllowed = () => {
    try { return window?.__stSkyOverlap === true; } catch { return false; }
  };
  const SniperPlantCls = engine.getClassByName?.("SniperPlant");
  const UIInGame = getEngineModuleExport("chunks:///_virtual/UI.ts", "UIInGame");
  const ZombiePool = getEngineModuleExport("chunks:///_virtual/CharacterManager.ts", "ZombiePool");
  const SquareType = getEngineModuleExport("chunks:///_virtual/LnC.ts", "SquareType");
  const SkyNode = cc?.Node;
  const SkyArmatureDisplay = [
    engine.getCc?.()?.internal?.ArmatureDisplay,
    engine.getClassByName?.("dragonBones.ArmatureDisplay"),
    engine.getCc?.()?.dragonBones?.ArmatureDisplay,
  ].find((candidate) => typeof candidate === "function" &&
    typeof candidate.prototype?.armature === "function" &&
    typeof candidate.prototype?.playAnimation === "function") ?? null;

  // locateStart() instantiates this.locator as the mouse-following
  // cursor, and the Square hover ghost clones currentSniperPlant.locator
  // and pokes its ArmatureDisplay — so it must be a Node carrying an
  // ArmatureDisplay component. We deliberately ship NO cursor art (see
  // buildSyntheticLocator below): the takeoff is the selection feedback.
  // No cursor art by design: an invisible synthetic locator node
  // satisfies locateStart (mouse-following node) and the Square hover
  // ghost (clones currentSniperPlant.locator and pokes its
  // ArmatureDisplay — hence the empty ArmatureDisplay component), but
  // renders nothing. The takeoff itself is the selection feedback.
  const buildSyntheticLocator = () => {
    try {
      if (typeof SkyNode === "function" && SkyArmatureDisplay) {
        const node = new SkyNode("SkyMGPLocator");
        node.addComponent(SkyArmatureDisplay);
        return node;
      }
    } catch (error) {
      logAt("warn", `skyshooter_mgp locator unavailable: ${error}`);
    }
    return null;
  };

  if (SkyshooterPlant?.prototype && SniperPlantCls?.prototype) {
    const SP = SniperPlantCls.prototype;
    const skyProto = SkyshooterPlant.prototype;

    const skyFlagsOff = (plant) => {
      plant.__skyLocating = false;
      plant.__skyLifted = false;
      plant.__skyPendingLand = false;
    };
    const skyLocateStart = (plant) => {
      plant.__skyLocating = true;
      plant.__skyArriveAt = Date.now();
      plant.__skyMfInit = false; // follow smoothing restarts from the actual spot
      plant.__skyEscort = false;
      if (skyEscortPlant === plant) skyEscortPlant = null;
      if (!plant.isFloating) {
        plant.__skyLifted = true;
        plant.isFloating = true; // native setter plays Fly once
      }
      armSkyIdle(plant);
    };
    // The escorting instance, stashed at engagement. NOT resolved through
    // ui.currentSniperPlant: a swallowed cancel still passes through
    // UIInGame.tryChangingIndex, which unconditionally nulls
    // currentSniperPlant (and the sniper UI state) around the cancel call
    // — so by the time the key handler runs, the UI selection can already
    // be gone. The stash is the only reliable handle.
    let skyEscortPlant = null;

    // Cancel intercept / guided landing. Takes the plant out of flight
    // mode with the same flag writes as the old exit (the idle timer
    // self-disarms on __skyLocating !== true), then glides to the landing
    // spot at the default move speed and lands there. Without
    // targetSquare the spot is the row-3 mower hover position; with
    // targetSquare (a left-click while following) the plant glides onto
    // that square and lands on it. Mid-shot / mid-food landings postpone
    // via __skyPendingLand; the settle path in specialPlantUpdateForce
    // then plays Land.
    const skyGuidedLand = (plant, targetSquare, mowerLane) => {
      plant.__skyLocating = false;
      plant.__skyLifted = false;
      plant.__skyPendingLand = false;
      plant.__skyMfInit = false;
      plant.__skyEscort = false;
      if (skyEscortPlant === plant) skyEscortPlant = null;
      plant.__skyLastAct = Date.now();
      // __skyLanding suppresses the native isFloating recompute for the
      // glide (the suppression in specialPeashooterUpdateEarly keys off
      // __skyLocating, which is already off — without this the recompute
      // sees the plant over the OLD square mid-glide and plays Land
      // early/at the wrong spot). NOTE: no wasLifted gate here — a plant
      // that was already floating at takeoff (water/sky square) has
      // __skyLifted false, and gliding it to a landing spot is still
      // meaningful; the finish() terrain check decides whether it
      // actually grounds.
      plant.__skyLanding = true;
      if (!plant.isFloating) { plant.__skyLanding = false; return; } // grounded: nothing to glide
      const sq00 = Square?.Square00?.worldPosition;
      const sw = Number(Square?.SquareWidth), sh = Number(Square?.SquareHeight);
      const ok = sq00 && Number.isFinite(sw) && Number.isFinite(sh) && sw > 0 && sh > 0;
      const finish = () => {
        plant.leapTween = null;
        plant.__skyLanding = false;
        if (plant.dead) return;
        if (plant.fooding || plant.shooting === true) {
          // Land anim would cut the food/shoot anim — settle path lands later
          plant.__skyPendingLand = true;
        } else {
          // only ground squares actually play Land; water/sky squares just
          // end the mode, still floating
          const sq = plant.plantInLnC;
          const st = sq?.getSquareType?.();
          const onGround = SquareType
            ? ((st === SquareType.solid || st === SquareType.deck) && !(sq?.TrapTiles?.length))
            : true;
          if (onGround && plant.isFloating) {
            plant.isFloating = false; // Land — parks over the mower
          }
        }
      };
      if (plant.leapTween) {
        try { plant.leapTween.stop(); } catch { /* ignore */ }
        plant.leapTween = null;
      }
      if (targetSquare) {
        // click-to-land: glide onto the clicked square, then end the mode.
        // Over ground the native Land oneshot plays; over water/sky the
        // mode just ends with the plant floating there.
        plant.__skyMowerHover = false;
        if (targetSquare !== plant.plantInLnC) skyReregister(plant, targetSquare);
        const pt = targetSquare?.plantPoint?.worldPosition ?? targetSquare?.node?.worldPosition;
        if (pt && typeof cc?.tween === "function") {
          plant.leapTween = cc.tween(plant)
            .to(SKY_MGP_MOVE_TIME, { worldPositionX: pt.x, worldPositionY: pt.y }, { easing: "quadOut" })
            .call(() => { finish(); })
            .start();
        } else {
          finish();
        }
        return;
      }
      // mower-strip landing (click on the strip, or F/ESC/D cancel):
      // park on that lane's mower — mowerLane overrides the default row 3
      const laneIdx = Number.isFinite(mowerLane) ? mowerLane : SKY_LAND_ROW;
      const sq = ok ? Square?.getLnC?.(laneIdx, 0) : null;
      if (sq && sq !== plant.plantInLnC) skyReregister(plant, sq);
      if (ok && typeof cc?.tween === "function") {
        const hoverX = sq00.x - sw; // parked over the mower
        const laneY = sq00.y - laneIdx * sh;
        plant.leapTween = cc.tween(plant)
          .to(SKY_MGP_MOVE_TIME, { worldPositionX: hoverX, worldPositionY: laneY }, { easing: "quadOut" })
          .call(() => { finish(); })
          .start();
      } else {
        finish();
      }
    };
    // Escort entry: a mower-strip CLICK while following. Glides to that
    // lane's mower hover spot at the default move speed and hands control
    // to the auto-pilot — the mode STAYS on (unlike the guided landing,
    // which parks and exits): the follow tick's escort branch takes over
    // steering once the glide tween clears. Landing anim is never played;
    // the plane keeps attacking throughout.
    const skyEscortStart = (plant, mowerLane) => {
      plant.__skyEscort = true;
      skyEscortPlant = plant;
      plant.__skyMfInit = false;
      plant.__skyLastAct = Date.now();
      plant.__skyLanding = true; // suppress native isFloating recompute mid-glide
      if (plant.leapTween) {
        try { plant.leapTween.stop(); } catch { /* ignore */ }
        plant.leapTween = null;
      }
      const sq00 = Square?.Square00?.worldPosition;
      const sw = Number(Square?.SquareWidth), sh = Number(Square?.SquareHeight);
      const ok = sq00 && Number.isFinite(sw) && Number.isFinite(sh) && sw > 0 && sh > 0;
      const laneIdx = Number.isFinite(mowerLane) ? mowerLane : SKY_LAND_ROW;
      const finish = () => {
        plant.leapTween = null;
        plant.__skyLanding = false;
      };
      const sq = ok ? Square?.getLnC?.(laneIdx, 0) : null;
      if (sq && sq !== plant.plantInLnC) skyReregister(plant, sq);
      if (ok && typeof cc?.tween === "function") {
        const hoverX = sq00.x - sw;
        const laneY = sq00.y - laneIdx * sh;
        plant.leapTween = cc.tween(plant)
          .to(SKY_MGP_MOVE_TIME, { worldPositionX: hoverX, worldPositionY: laneY }, { easing: "quadOut" })
          .call(() => { finish(); })
          .start();
      } else {
        finish();
      }
      logAt("info", "skyshooter_mgp escort engaged (strip click)");
    };
    // Escort scan: the lane whose leftmost live zombie is closest to the
    // house, plus an "any zombie on the board" flag (no threat = idle).
    // Per-lane hysteresis (half a square) keeps the plane from flickering
    // between two lanes with nearly-equal threats; a lane with no zombies
    // never holds the plane. Falls back to the plant's current lane (then
    // row 3) on error.
    const skyEscortScan = (plant) => {
      try {
        const cur = Math.max(0, Math.min(4, Number(plant?.plantInLnC?.lIndex ?? SKY_LAND_ROW)));
        const leftmost = [];
        for (let l = 0; l < 5; l++) {
          let minX = Infinity;
          const pool = Square?.getLnC?.(l, 0)?.inLane?.zombiePool?.() ?? [];
          for (const z of pool) {
            if (!z || z.dead) continue;
            const x = Number(z.worldPosition?.x ?? z._worldPositionX);
            if (Number.isFinite(x) && x < minX) minX = x;
          }
          leftmost.push(minX);
        }
        let any = false, best = -1, bestX = Infinity;
        for (let l = 0; l < 5; l++) {
          if (!Number.isFinite(leftmost[l])) continue;
          any = true;
          if (leftmost[l] < bestX) { bestX = leftmost[l]; best = l; }
        }
        if (!any || best < 0) return { any: false, lane: cur };
        if (best === cur) return { any: true, lane: cur };
        if (!Number.isFinite(leftmost[cur])) return { any: true, lane: best };
        const sw = Number(Square?.SquareWidth);
        const margin = (Number.isFinite(sw) ? sw : 100) * 0.5;
        return { any: true, lane: bestX < leftmost[cur] - margin ? best : cur };
      } catch { return { any: false, lane: SKY_LAND_ROW }; }
    };
    // Hand control back from the auto-pilot to the cursor.
    const skyEscortResume = (inst, why) => {
      inst.__skyEscort = false;
      if (skyEscortPlant === inst) skyEscortPlant = null;
      inst.__skyMfInit = false;
      inst.__skyLastAct = Date.now();
      // grounded-idle resume: take off again (the isFloating setter plays
      // the native Fly oneshot). Without this the plant slides toward the
      // cursor in its grounded state, and a click-to-land then hits the
      // guided-land "grounded: nothing to glide" early return — the mode
      // dies but the plant never glides, stranding it at the raw cursor
      // spot (the old non-standard-coordinate bug).
      if (!inst.isFloating) {
        try { inst.isFloating = true; } catch { /* ignore */ }
        inst.__skyLifted = true;
      }
      // restore the sniper UI state the swallowed cancel destroyed —
      // without it the F/click landing paths (index === -4,
      // currentSniperPlant) never fire again
      try {
        const ui = UIInGame?.component;
        if (ui) { ui.currentSniperPlant = inst; ui.index = -4; }
      } catch { /* ignore */ }
      logAt("info", `skyshooter_mgp escort off (${why}), mouse follow resumed`);
    };
    // Per-frame follow driver, hooked after specialPlantUpdateForce (runs
    // every frame regardless of leap state). Exponential approach at ~6/s
    // gives the AirRaid glide-in feel after takeoff, then locks 1:1.
    // Deliberately NOT skipped during fooding: moving mid-PF is allowed
    // (Food_Sky barrage fires from the actual position), so the plane
    // keeps tracking the cursor through the whole food animation.
    const skyFollowTick = (plant) => {
      try {
        if (!plant || plant.dead || plant.sheepend) return;
        if (Number(plant.ID) !== SKYSHOOTER_MGP_ID) return;
        if (plant.__skyLocating !== true) {
          plant.__skyMfInit = false;
          plant.__skyEscort = false;
          if (skyEscortPlant === plant) skyEscortPlant = null;
          return;
        }
        if (plant.leapTween) return; // landing/escort glide in progress
        const pos = SkyMouse?.position;
        const sq00 = Square?.Square00?.worldPosition;
        const sw = Number(Square?.SquareWidth), sh = Number(Square?.SquareHeight);
        if (!pos || !sq00 || !Number.isFinite(sw) || !Number.isFinite(sh) || sw <= 0 || sh <= 0) return;
        // clamp: mower strip on the left through the rightmost column, lawn rows only
        let tx = Math.min(sq00.x + sw * 8, Math.max(sq00.x - sw, pos.x));
        let ty = Math.min(sq00.y, Math.max(sq00.y - sh * 4, pos.y));
        let scan = null;
        if (plant.__skyEscort === true) {
          // auto-pilot. Two sub-states: with a threat on the board the
          // plane holds the mower-column hover spot on the threat lane;
          // with NONE it glides to the row-3 mower spot and LANDS there
          // (the isFloating setter plays the native Land oneshot), and
          // takes off again (Fly oneshot) the moment a zombie shows up.
          scan = skyEscortScan(plant);
          if (!scan.any) {
            if (!plant.isFloating) {
              // grounded idle: hold the parking spot, nothing to steer
              plant.__skyLastAct = Date.now();
              return;
            }
            tx = sq00.x - sw;
            ty = sq00.y - SKY_LAND_ROW * sh;
          } else {
            if (!plant.isFloating && !plant.fooding) {
              try { plant.isFloating = true; } catch { /* ignore */ } // Fly oneshot
              plant.__skyMfInit = false; // smoothing restarts from the grounded spot
            }
            tx = sq00.x - sw;
            ty = sq00.y - scan.lane * sh;
          }
        }
        const now = Date.now();
        const dt = Math.min(0.05, Math.max(0.001, (now - (plant.__skyMfAt || now)) / 1000));
        plant.__skyMfAt = now;
        const wp = plant.worldPosition;
        if (!wp) return;
        if (plant.__skyMfInit !== true) {
          plant.__skyMfX = wp.x;
          plant.__skyMfY = wp.y;
          plant.__skyMfInit = true;
        }
        const k = Math.min(1, 6 * dt);
        const nx = plant.__skyMfX + (tx - plant.__skyMfX) * k;
        const ny = plant.__skyMfY + (ty - plant.__skyMfY) * k;
        plant.__skyMfX = nx;
        plant.__skyMfY = ny;
        if (plant.__skyEscort === true && scan && !scan.any &&
            plant.isFloating && !plant.fooding &&
            Math.abs(nx - tx) < 3 && Math.abs(ny - ty) < 3) {
          // idle arrival: snap and land (Land oneshot via the setter)
          plant.__skyMfX = tx;
          plant.__skyMfY = ty;
          try { plant.isFloating = false; } catch { /* ignore */ }
        }
        const lane = Math.max(0, Math.min(4, Math.round((sq00.y - ny) / sh)));
        const onMower = nx < sq00.x - sw * 0.45;
        const col = onMower ? 0 : Math.max(0, Math.min(8, Math.round((nx - sq00.x) / sw)));
        const target = Square?.getLnC?.(lane, col);
        if (target && target !== plant.plantInLnC) skyReregister(plant, target);
        plant.__skyMowerHover = onMower === true;
        try { plant.worldPosition = new cc.Vec3(nx, ny, wp.z || 0); }
        catch { plant.worldPositionX = nx; plant.worldPositionY = ny; }
        plant.__skyLastAct = Date.now(); // hovering is active use: suppress the 10s idle land
      } catch (err) { logAt("warn", `skyshooter_mgp mouse-follow tick failed: ${err}`); }
    };
    const skyCancelSelection = (plant) => {
      try {
        const ui = UIInGame?.component;
        if (ui?.currentSniperPlant === plant && ui?.index === -4) {
          ui.tryChangingIndex?.(-1); // funnels into locateCancel -> skyGuidedLand
          return;
        }
      } catch { /* ignore */ }
      skyGuidedLand(plant);
    };

    // 10s inactivity: no move operation lands the plant and ends the
    // flight-follow mode.
    const SKY_IDLE_MS = 10000;
    const skyIdleTimers = new WeakMap();
    const disarmSkyIdle = (plant) => {
      const cancel = skyIdleTimers.get(plant);
      if (typeof cancel === "function") { try { cancel(); } catch { /* ignore */ } }
      skyIdleTimers.delete(plant);
    };
    const armSkyIdle = (plant) => {
      disarmSkyIdle(plant);
      plant.__skyLastAct = Date.now();
      const cancel = ctx.runtime.setInterval(() => {
        if (plant.__skyLocating !== true) { disarmSkyIdle(plant); return; }
        if (Date.now() - (plant.__skyLastAct || 0) < SKY_IDLE_MS) return;
        try {
          const ui = UIInGame?.component;
          if (ui?.currentSniperPlant === plant && ui?.index === -4) ui.tryChangingIndex?.(-1);
          else skyGuidedLand(plant);
        } catch { /* ignore */ }
      }, 1000, { label: "skyshooter_mgp flight idle" });
      skyIdleTimers.set(plant, cancel);
    };

    // v1.6.7 F hotkey: takeoff without a mouse click. Mirrors the native
    // baseLocatable gate (nothing selected, not paused, plant idle and on
    // the ground) and then runs the same locateStart path a left-click
    // does. With several sky MGPs on the lawn the first eligible one in
    // board scan order takes off.
    // v1.6.8: F is now bidirectional — while in flight-follow mode a
    // second press lands immediately via the same
    // tryChangingIndex(-1) -> locateCancel -> skyGuidedLand path as a
    // mower-strip click (mid-shot landings still wait for the volley via
    // __skyPendingLand).
    const skyHotkeyTakeoff = () => {
      try {
        const ui = UIInGame?.component;
        if (!ui || ui.index !== -1 || ui.paused) return;
        if (LevelPlay && LevelPlay.gaming === false) return;
        for (const square of Array.from(Square?.getAllLnC?.() ?? [])) {
          for (const plant of square.plantInSquare ?? []) {
            if (Number(plant?.ID) !== SKYSHOOTER_MGP_ID) continue;
            if (!isAlive(plant) || plant.fooding || plant.sheepend || plant.leapTween) continue;
            if (plant.__skyLocating === true || plant.locatorNode) continue;
            if (!plant.locator) {
              const tpl = buildSyntheticLocator();
              if (!tpl) return;
              plant.locator = tpl;
            }
            SP.locateStart.call(plant);
            logAt("info", `skyshooter_mgp F takeoff (sq=${square.lIndex},${square.cIndex})`);
            return;
          }
        }
      } catch (error) {
        logAt("warn", `skyshooter_mgp F takeoff failed: ${error}`);
      }
    };
    // Key routing (window capture, runs before the engine's own input):
    //  - F while ESCORTING hands control back to the cursor (the only key
    //    escort answers to); the event is consumed so the engine's cancel
    //    chain never sees it.
    //  - F while FOLLOWING lands immediately through the same
    //    tryChangingIndex(-1) -> locateCancel -> skyGuidedLand path as a
    //    strip click (mid-shot landings still wait for the volley via
    //    __skyPendingLand).
    //  - F otherwise = takeoff hotkey (no mouse click needed).
    //  - D / ESC while following cancel through the same chain; while
    //    escorting they are ignored here — the cancel they trigger in the
    //    engine is swallowed by the specialSniperPlantLocateCancel
    //    intercept, so escort keeps running.
    const skyKeyDown = (event) => {
      try {
        const code = event?.code ?? event?.keyCode;
        const isF = code === "KeyF" || code === "f" || code === "F" || code === 70;
        const isD = code === "KeyD" || code === "d" || code === "D" || code === 68;
        const isEsc = code === "Escape" || code === "Esc" || code === 27;
        if (!isF && !isD && !isEsc) return;
        const ui = UIInGame?.component;
        const stash = skyEscortPlant;
        const plant = (stash && !stash.dead &&
                       stash.__skyLocating === true && stash.__skyEscort === true)
          ? stash
          : ui?.currentSniperPlant;
        if (isF) {
          if (plant && Number(plant.ID) === SKYSHOOTER_MGP_ID &&
              plant.__skyLocating === true && plant.__skyEscort === true) {
            if (typeof event.preventDefault === "function") event.preventDefault();
            if (typeof event.stopPropagation === "function") event.stopPropagation();
            skyEscortResume(plant, "F");
            return;
          }
          if (ui?.index === -4 && plant && Number(plant?.ID) === SKYSHOOTER_MGP_ID) {
            ui.tryChangingIndex?.(-1); // -> locateCancel -> skyGuidedLand (row-3 mower spot)
            logAt("info", "skyshooter_mgp F landing");
          } else {
            skyHotkeyTakeoff();
          }
          return;
        }
        // D / ESC
        if (!plant || Number(plant?.ID) !== SKYSHOOTER_MGP_ID) return;
        if (plant.__skyLocating === true && plant.__skyEscort === true) return; // escort: cancel is swallowed in locateCancel
        if (ui?.index === -4) ui.tryChangingIndex?.(-1);
      } catch { /* ignore */ }
    };
    try {
      if (typeof window !== "undefined" && window?.addEventListener) {
        window.addEventListener("keydown", skyKeyDown, true);
        ctx.runtime.onDispose(() => {
          try { window.removeEventListener("keydown", skyKeyDown, true); } catch { /* ignore */ }
        });
      }
    } catch { /* no window: D/ESC exit unavailable */ }

    // v1.7.1: plant food hotkey while in flight-follow mode. The game's
    // default PF trigger is the middle mouse button; with the plane glued
    // to the cursor the native PF-then-click flow can't target it, so a
    // middle click anywhere while a sky MGP is in flight mode feeds the
    // flying plant directly. Consumed in the capture phase (preventDefault
    // also blocks the browser's middle-click autoscroll) so the engine's
    // own middle-click handling can't double-fire.
    // v1.7.3: two cast modes. With a stored charge (earned by 40 bullets,
    // see the _shoot wrapper) the cast is free — food()
    // alone never touches the plant-food bank (the square's plantfood()
    // flow decrements it separately), so a charged cast is just food().
    // Without a charge the click mirrors the native flow: cast only when
    // the bank has food, and decrement exactly one on success. A press
    // while gliding to land (leapTween set) keeps the charge and does
    // nothing — press again after touchdown.
    // Grounded plants keep the NATIVE flow untouched here (middle click
    // arms the PF hand, click the plant); the LnC.plantfood wrapper
    // below makes a grounded charged cast free without touching the bank.
    const skyMiddleClick = (event) => {
      try {
        if (event?.button !== 1) return;
        const ui = UIInGame?.component;
        const plant = ui?.currentSniperPlant;
        if (!plant || Number(plant?.ID) !== SKYSHOOTER_MGP_ID) return;
        if (plant.__skyLocating !== true || plant.dead) return;
        // 托管(escort)模式下中键大招不喂飞行mgp：直接放行走原生流程，
        // 中键可正常给其他植物放大；仅手动跟随模式保留中键直接喂。
        if (plant.__skyEscort === true) return;
        if (plant.fooding || plant.sheepend || !plant.foodable) return;
        if (typeof event.preventDefault === "function") event.preventDefault();
        if (typeof event.stopPropagation === "function") event.stopPropagation();
        if (plant.__skyPfCharged === true) {
          if (plant.leapTween) return; // landing glide: charge waits for touchdown
          plant.__skyPfCharged = false;
          try { if (plant.food?.() === true) logAt("info", "skyshooter_mgp charged PF cast (free)"); } catch { /* ignore */ }
          return;
        }
        const bank = Number(PlantFoodCount?.plantFoodNum);
        const freePF = SandBoxLevelSettingWindow?.freePF === true;
        if ((!Number.isFinite(bank) || bank <= 0) && !freePF) {
          try { PlantFoodCount?.plantfoodWarn?.(); } catch { /* ignore */ }
          return;
        }
        let cast = false;
        try { cast = plant.food?.() === true; } catch { /* ignore */ }
        if (cast && !freePF) {
          try { PlantFoodCount?.component?.plantFoodDec?.(); } catch { /* ignore */ }
          logAt("info", "skyshooter_mgp PF via middle click (bank -1)");
        } else if (cast) {
          logAt("info", "skyshooter_mgp PF via middle click (sandbox freePF)");
        }
      } catch { /* ignore */ }
    };

    // v1.7.5: grounded charged PF via the native middle-click flow. The
    // direct middle-click-on-plant entry is LnC.plantMouseReact (NOT
    // plantfood — that one only serves wave actions / the PF hand): it
    // food()s every foodable plant on the square when the bank has food,
    // warns otherwise, then decrements once. Intercept it: a CHARGED sky
    // MGP on the square casts from its charge instead — no bank check, no
    // warn, no decrement — with the native success side effect (tile
    // onFoodedByPlayer). The plantfood wrapper below covers the PF-hand /
    // wave-action path the same way. No charge → native path untouched.
    const SKY_MIDDLE_BUTTON = cc.EventMouse?.BUTTON_MIDDLE ?? 1;
    if (typeof LnC?.prototype?.plantMouseReact === "function") {
      safeWrapMethod(ctx, {
        target: LnC.prototype,
        methodName: "plantMouseReact",
        priority: 999,
        handler({ thisArg, args, callNext }) {
          try {
            if (args?.[0]?.getButton?.() !== SKY_MIDDLE_BUTTON) return callNext(...args);
            const charged = thisArg?.getAllPlants?.(!1)?.find?.(
              (p) => p && Number(p.ID) === SKYSHOOTER_MGP_ID &&
                    p.__skyPfCharged === true && p.foodable && !p.fooding &&
                    !p.sheepend && !p.dead && !p.leapTween);
            if (charged) {
              charged.__skyPfCharged = false;
              const ok = charged.food?.() === true;
              if (ok) {
                try {
                  (thisArg.tilesInSquare ?? []).forEach((tile) => tile?.onFoodedByPlayer?.());
                } catch { /* ignore */ }
                logAt("info", "skyshooter_mgp grounded charged PF cast (free, native middle-click)");
                return false; // mirror native: middle-click PF sets no plant-handled flag
              }
              charged.__skyPfCharged = true; // refused: restore, fall through
            }
          } catch { /* ignore */ }
          return callNext(...args);
        },
      });
    }
    if (typeof LnC?.prototype?.plantfood === "function") {
      safeWrapMethod(ctx, {
        target: LnC.prototype,
        methodName: "plantfood",
        priority: 999,
        handler({ thisArg, args, callNext }) {
          try {
            const charged = thisArg?.getAllPlants?.(!1)?.find?.(
              (p) => p && Number(p.ID) === SKYSHOOTER_MGP_ID &&
                    p.__skyPfCharged === true && p.foodable && !p.fooding &&
                    !p.sheepend && !p.dead);
            if (charged) {
              if (charged.leapTween) return callNext(...args); // mid-glide: native decides
              charged.__skyPfCharged = false;
              const ok = charged.food?.() === true;
              if (ok) {
                if (!args[0]) {
                  try {
                    const ui = UIInGame?.component;
                    if (ui) { ui.index = -1; ui.tryChangingIndex?.(-1); }
                  } catch { /* ignore */ }
                  try {
                    (thisArg.tilesInSquare ?? []).forEach((tile) => tile?.onFoodedByPlayer?.());
                  } catch { /* ignore */ }
                }
                logAt("info", "skyshooter_mgp charged PF cast via native flow (free)");
                return;
              }
              charged.__skyPfCharged = true; // refused: restore, fall through
            }
          } catch { /* ignore */ }
          return callNext(...args);
        },
      });
    }
    try {
      if (typeof window !== "undefined" && window?.addEventListener) {
        window.addEventListener("mousedown", skyMiddleClick, true);
        ctx.runtime.onDispose(() => {
          try { window.removeEventListener("mousedown", skyMiddleClick, true); } catch { /* ignore */ }
        });
      }
    } catch { /* no window: PF hotkey unavailable */ }

    // Protocol gates.
    skyProto.sniperPlantLocatable = function () {
      return Number(this?.ID) === SKYSHOOTER_MGP_ID;
    };
    skyProto.LocateStartKeyCode = function () { return null; };
    skyProto.baseLocatable = function (...a) { return SP.baseLocatable.apply(this, a); };

    // Left-click entry: Plant.onMouseDown -> specialPlantOnMouseDown.
    const origSkyMouseDown = skyProto.specialPlantOnMouseDown;
    skyProto.specialPlantOnMouseDown = function (...a) {
      if (Number(this?.ID) !== SKYSHOOTER_MGP_ID) {
        return origSkyMouseDown ? origSkyMouseDown.apply(this, a) : false;
      }
      if (!this.locator) {
        const tpl = buildSyntheticLocator();
        if (!tpl) return false;
        this.locator = tpl;
      }
      return SP.specialPlantOnMouseDown.apply(this, a);
    };

    // Square-click fallback while in flight-follow mode (the window-level
    // capture listener handles real clicks first; this covers clicks that
    // bypass it). Same click-to-land rule — only a square occupied by
    // another plant blocks (unless StatTweak's skyOverlap toggle allows
    // it; skyshooter_mgp is plantable on any terrain,
    // so water/sky squares are valid "end the mode here, still airborne"
    // targets and putPlantAvailable is NOT consulted); escort clicks are
    // inert. Outside the mode this falls back to the native one-shot
    // trigger.
    skyProto.trigger = function (square) {
      if (Number(this?.ID) !== SKYSHOOTER_MGP_ID || this.__skyLocating !== true) {
        return SP.trigger.call(this, square);
      }
      try {
        if (this.__skyEscort === true) return false; // escort: clicks are inert
        if (!square) return false;
        const occupied = (square?.plantInSquare ?? []).some(
          (p) => p && p !== this && isAlive(p));
        if (occupied && !skyOverlapAllowed()) return false;
        skyGuidedLand(this, square);
      } catch (error) {
        logAt("warn", `skyshooter_mgp click-land failed: ${error}`);
      }
      return false;
    };

    // ---- v1.4.0: aggro grace / off-lawn targeting / mower-column hover ----
    // (a) Aggro-drop grace. detectEnemy drives the whole fire cycle; when
    //     the target flickers out at the exact moment a volley comes off
    //     cooldown (mid-leap square swaps, zombie body-rec edges), the
    //     attack stalls until the next detect. Remember the last positive
    //     detection and keep reporting "target present" for one shoot
    //     cycle (sky_mgp interval 0.9s + margin), so at most one extra
    //     volley fires after the target is actually gone.
    const SKY_AGGRO_GRACE_MS = 1000;
    const origSkyDetectEnemy = skyProto.detectEnemy;
    if (typeof origSkyDetectEnemy === "function") {
      skyProto.detectEnemy = function (...a) {
        const r = origSkyDetectEnemy.apply(this, a);
        try {
          if (Number(this?.ID) !== SKYSHOOTER_MGP_ID) return r;
          const now = Date.now();
          if (r) {
            this.__skyAggroAt = now;
            return true;
          }
          if (now - (this.__skyAggroAt || 0) < SKY_AGGRO_GRACE_MS) return true;
        } catch { /* ignore */ }
        return r;
      };
    }

    // v1.7.3: PF charge. Replaces the v1.3.4 auto-PF roll rescue (now
    // removed — v1.8.0's mouse-follow mode made mid-flight PF reliable,
    // so the queue was dead weight). Instead, every bullet
    // charges the plant: _shoot fires once PER PEA, not per volley
    // (observed: charged after 3 volleys of 4, or 2 volleys of 5), so
    // SKY_PF_CHARGE_BULLETS = 40 = 10 volleys before the 5-way PF
    // upgrade, 8 after. v1.7.4: charges in ANY mode, not just flight —
    // a grounded plane banks a charge before takeoff. At the threshold
    // the plant gains one stored PF charge (max 1, announced with the
    // evolve sound) that the middle-click handler below casts for free.
    const SKY_PF_CHARGE_BULLETS = 40;

    // Error surface: _shoot is async (generator wrapper), so failures
    // surface as rejected promises that the anim event dispatcher swallows
    // silently — log the first failure with its stack.
    // v1.8.2: registered via safeWrapMethod (was a raw skyProto._shoot =
    // assignment). The raw assignment replaced the HookManager's own
    // wrapper, so restoring hooks at mod reload failed with "target
    // changed outside HookManager" and blocked ALL live mod reloads.
    const skyPfChargeWrap = ({ thisArg, args, callNext }) => {
      try {
        if (Number(thisArg?.ID) === SKYSHOOTER_MGP_ID &&
            !thisArg.dead && !thisArg.fooding &&
            thisArg.__skyPfCharged !== true) {
          thisArg.__skyVolleys = (thisArg.__skyVolleys || 0) + 1;
          if (thisArg.__skyVolleys >= SKY_PF_CHARGE_BULLETS) {
            thisArg.__skyVolleys = 0;
            thisArg.__skyPfCharged = true;
            try { sounds?.playPlantEvolve?.(); } catch { /* ignore */ }
            logAt("info", "skyshooter_mgp PF charged (40 bullets)");
          }
        }
      } catch { /* ignore */ }
      let r;
      try {
        r = callNext(...args);
      } catch (e) {
        if (thisArg?.__skyShootErrLogged !== true) {
          thisArg.__skyShootErrLogged = true;
          logAt("warn", `skyshooter_mgp _shoot threw: ${e?.stack || e}`);
        }
        return null;
      }
      try {
        Promise.resolve(r)?.catch?.((e) => {
          if (thisArg?.__skyShootErrLogged !== true) {
            thisArg.__skyShootErrLogged = true;
            logAt("warn", `skyshooter_mgp _shoot rejected: ${e?.stack || e}`);
          }
        });
      } catch { /* ignore */ }
      return r;
    };
    safeWrapMethod(ctx, {
      target: skyProto,
      methodName: "_shoot",
      priority: 1002,
      handler: skyPfChargeWrap,
    });
    // Wall-clock dt: during flight the wrapper occasionally sees every
    // call arrive with args[0] = 0 (the component scheduler is skipped
    // while something else drives characterUpdate directly with 0), which
    // freezes the shootCD countdown. Fall back to wall-clock delta,
    // clamped, and only while a level is actually running.
    const skyWallDt = (plant, argDt) => {
      const dtNum = Number(argDt);
      if (dtNum > 0) {
        plant.__skyForceAt = Date.now();
        return dtNum;
      }
      if (LevelPlay && LevelPlay.gaming === false) return 0;
      const nowMs = Date.now();
      const last = plant.__skyForceAt || nowMs;
      plant.__skyForceAt = nowMs;
      return Math.min(0.05, Math.max(0, (nowMs - last) / 1000));
    };
    // Stuck-tween watchdog: every legit move (leapTo / hover) finishes in
    // <= 1.2s. If leapTween stays set while the world position hasn't
    // moved for 1.8s, the tween is dead (stopped without its callback,
    // or lost by the engine) and the flag otherwise silences the whole
    // attack cycle — clear it and re-arm the arrival cooldown.
    const skyTweenWatchdog = (plant) => {
      try {
        if (!plant?.leapTween || plant.dead) { plant.__skyLeapStillAt = 0; return; }
        const wp = plant.worldPosition;
        if (!wp) return;
        if (plant.__skyLeapX !== wp.x || plant.__skyLeapY !== wp.y) {
          plant.__skyLeapX = wp.x;
          plant.__skyLeapY = wp.y;
          plant.__skyLeapStillAt = 0;
          return;
        }
        if (!plant.__skyLeapStillAt) { plant.__skyLeapStillAt = Date.now(); return; }
        if (Date.now() - plant.__skyLeapStillAt > 1800) {
          plant.__skyLeapStillAt = 0;
          plant.__skyWatchdogFires = (plant.__skyWatchdogFires || 0) + 1;
          try { plant.leapTween.stop?.(); } catch { /* ignore */ }
          plant.leapTween = null;
          plant.__skyArriveAt = Date.now();
          logAt("info", `skyshooter_mgp stuck tween cleared (sq=${plant.plantInLnC?.lIndex},${plant.plantInLnC?.cIndex})`);
        }
      } catch { /* ignore */ }
    };

    // (b) Detector health. Two defects collide here:
    //     1. Native setDetecter anchors the detection rectangle at the
    //        SQUARE's node. When the judged square is off-lawn (mower-
    //        band hover column -1, judged from world position), that
    //        node is a far-off-screen placeholder (observed at x=-1056)
    //        and the detector leaves the lawn entirely — the plant goes
    //        silent while everything else (inLane, zombie pool) stays
    //        healthy. Skip re-creation for off-lawn judged squares and
    //        keep the previous on-lawn rectangle (spans the lawn anyway).
    //     2. Native width spans plant-column → lawn right edge, so
    //        zombies that spawned but not yet entered are never
    //        acquired. Rebuild a few columns wider for sky_mgp.
    const SKY_EXTRA_RANGE_COLS = 1.5;
    const SkyRectangle = getEngineModuleExport("chunks:///_virtual/CharacterManager.ts", "Rectangle");
    const origSetDetecter = skyProto.setDetecter;
    if (typeof origSetDetecter === "function" && SkyRectangle && Square) {
      skyProto.setDetecter = function (t, o) {
        try {
          if (Number(this?.ID) === SKYSHOOTER_MGP_ID) {
            const l = Number(o?.lIndex), c = Number(o?.cIndex);
            if (Number.isFinite(l) && Number.isFinite(c) &&
                (c < 0 || c > 8 || l < 0 || l > 4)) {
              return; // off-lawn judged square: keep last on-lawn detector
            }
          }
        } catch { /* ignore */ }
        origSetDetecter.call(this, t, o);
        try {
          if (Number(this?.ID) !== SKYSHOOTER_MGP_ID) return;
          const c = Number(o?.cIndex);
          if (!Number.isFinite(c) || c < 0 || !o?.node) return;
          this.detector = SkyRectangle.createRectangleNodeSide(
            o.node,
            Square.SquareWidth * (9 - c + SKY_EXTRA_RANGE_COLS),
            Square.SquareHeight,
          );
        } catch { /* ignore */ }
      };
    }

    // (c) Mower-column hover. The grid has NO clickable squares left of
    //     column 0 — that strip is a single abstract shared LnC (cIndex
    //     -1, no lane identity), which is why a square-click can never
    //     steer there. While flight-follow is active, a left-click whose
    //     WORLD position lands in that strip (left of column 0's left
    //     edge, inside a lane's vertical band) instead flies the plant
    //     to hover over that lane's mower. The registered square stays
    //     at (lane, 0): lane logic, shooting and PF are unchanged; only
    //     the visual position moves. Exiting the mode while hovering
    //     lands the plant right there, parked over the mower (v1.7.0).
    const SkyMouse = getEngineModuleExport("chunks:///_virtual/Mouse.ts", "Mouse");
    // Logical re-registration onto (lane, 0), mirroring what leapTo does
    // (splice out of the old square's plantInSquare, push into the new
    // one, assign plantInLnC/inLnC, readIndex, square-change side
    // effects) — minus the position tween, since the sprite hovers left
    // of the square over the mower instead of on the plantPoint.
    const skyReregister = (plant, square) => {
      if (!square || square === plant.plantInLnC) return;
      const old = plant.plantInLnC;
      const arr = typeof plant.inLnCArray === "function"
        ? plant.inLnCArray()
        : (old?.plantInSquare ?? []);
      const i = arr.indexOf(plant);
      if (i !== -1) arr.splice(i, 1);
      if (!square.plantInSquare.includes(plant)) square.plantInSquare.push(plant);
      plant.plantInLnC = square;
      try { plant.inLnC = square; } catch { /* getter-only: ignore */ }
      // Reparent like leapTo does (plant node lives under the square's
      // plantPoint) — skipping this left the node under the old square
      // and confused per-frame square logic.
      try {
        if (square.plantPoint && plant.node) {
          plant.node.setParent(square.plantPoint, true);
          if (plant.body) plant.body.setParent(plant.node, true);
        }
      } catch { /* ignore */ }
      square.readIndex?.();
      old?.readIndex?.();
      plant.specialPlantOnSquareChange?.(old, square);
    };

    // Window-level click-to-land / escort engage. In follow mode the
    // sprite is glued to the cursor, so a left-click that targets a
    // square physically hits the PLANT node first — the engine's square
    // mousedown (which would call trigger) never fires. This capture-
    // phase window listener runs before every engine handler: a board
    // click (lanes 0-4, columns 0-8) lands the plant on that square
    // immediately and consumes the event, so no engine-side path can
    // delay or swallow it. Clicks outside the board band (cards, PF
    // bank) are left alone.
    // A click on the mower strip hands control to the escort auto-pilot:
    // the plane glides to that lane's mower hover spot, STAYS airborne,
    // and keeps the mode — it holds the mower-column hover spot on the
    // lane whose leftmost live zombie is closest to the house (half-
    // square hysteresis against lane flicker) and keeps attacking from
    // there. Escort is a NON-MOVEMENT mode: only F hands control back to
    // the cursor — ESC/D/right-click/left-click/card-pick do NOTHING to
    // it (left clicks on the board are consumed inert; clicks on cards/
    // UI outside the board band pass through untouched). Merely moving
    // the cursor over the strip does NOTHING — only the strip click
    // engages.
    const skyClickLand = (event) => {
      try {
        if (event?.button !== 0) return;
        const ui = UIInGame?.component;
        const plant = ui?.currentSniperPlant;
        if (!plant || Number(plant?.ID) !== SKYSHOOTER_MGP_ID) return;
        if (ui?.index !== -4 || plant.__skyLocating !== true || plant.dead || plant.sheepend) return;
        const pos = SkyMouse?.position;
        const sq00 = Square?.Square00?.worldPosition;
        const sw = Number(Square?.SquareWidth), sh = Number(Square?.SquareHeight);
        if (!pos || !sq00 || !Number.isFinite(sw) || !Number.isFinite(sh) || sw <= 0 || sh <= 0) return;
        const lane = Math.round((sq00.y - pos.y) / sh);
        if (lane < 0 || lane > 4) return; // outside the lawn band: UI area, let it through
        const col = Math.round((pos.x - sq00.x) / sw);
        if (plant.__skyEscort === true) {
          // escort is fully autonomous: board-band left-clicks are INERT
          // (consumed so neither the engine's trigger chain nor the
          // follow-mode landing can see them) — they never steer, never
          // re-target, never cut the mode. Only F (resume follow) and
          // ESC/D/right-click (swallowed cancel) control escort.
          if (typeof event.stopPropagation === "function") event.stopPropagation();
          if (typeof event.preventDefault === "function") event.preventDefault();
          return;
        }
        if (col < 0) {
          // mower strip: the strip click hands control to the auto-pilot
          // (glide there, stay airborne, keep the mode)
          if (typeof event.stopPropagation === "function") event.stopPropagation();
          if (typeof event.preventDefault === "function") event.preventDefault();
          skyEscortStart(plant, lane);
          return;
        }
        if (col > 8) return; // right margin: keep following
        const square = Square?.getLnC?.(lane, col);
        if (!square) return;
        // skyshooter_mgp is plantable on any terrain: the ONLY invalid
        // click target is a square occupied by another plant (allowed
        // when StatTweak's skyOverlap toggle is on). Water/sky squares
        // are valid "end the mode here" targets — putPlantAvailable is
        // deliberately NOT consulted (it rejects water and would silently
        // swallow the click while the plane just keeps following the
        // cursor).
        const occupied = (square?.plantInSquare ?? []).some(
          (p) => p && p !== plant && isAlive(p));
        if (occupied && !skyOverlapAllowed()) return;
        if (typeof event.stopPropagation === "function") event.stopPropagation();
        if (typeof event.preventDefault === "function") event.preventDefault();
        skyGuidedLand(plant, square);
      } catch (error) {
        logAt("warn", `skyshooter_mgp click-land failed: ${error}`);
      }
    };
    try {
      if (typeof window !== "undefined" && window?.addEventListener) {
        window.addEventListener("mousedown", skyClickLand, true);
        ctx.runtime.onDispose(() => {
          try { window.removeEventListener("mousedown", skyClickLand, true); } catch { /* ignore */ }
        });
      }
    } catch { /* no window: click-to-land falls back to the trigger hook */ }

    // locateStart / locateCancel are invoked through the instance
    // ("this.locateStart()"), so they must exist on OUR prototype too —
    // delegating to SniperPlant's implementations is not enough via the
    // chain because SkyshooterPlant doesn't inherit SniperPlant.
    skyProto.locateStart = function (...a) { return SP.locateStart.apply(this, a); };
    skyProto.locateCancel = function (...a) { return SP.locateCancel.apply(this, a); };

    // Sniper protocol callbacks with the fly/land adaptation.
    skyProto.specialSniperPlantLocateStart = function () { skyLocateStart(this); };
    skyProto.specialSniperPlantLocateCancel = function () {
      try {
        if (Number(this?.ID) !== SKYSHOOTER_MGP_ID) return;
        if (this.__skyLocating !== true || this.dead) return;
        // escort is a NON-MOVEMENT mode: every cancel source except F
        // (right-click, card pick, ESC/D, programmatic) is swallowed so
        // the auto-pilot keeps running. F never reaches this path — the
        // window-capture key handler consumes it and calls
        // skyEscortResume directly.
        if (this.__skyEscort === true) return;
        skyGuidedLand(this);
      } catch { /* ignore */ }
    };
    skyProto.specialSniperPlantTrigger = function (square) {
      try {
        if (Number(this?.ID) !== SKYSHOOTER_MGP_ID || this.__skyLocating !== true) {
          // one-shot relocate outside flight mode (native behavior)
          if (square?.putPlantAvailable?.(true, this.ID)) {
            this.leapTo(square, SKY_MGP_MOVE_TIME, 0, true, false, "quadOut");
          } else {
            try { sounds?.playSniperPlantCancelSound?.(); } catch { /* ignore */ }
          }
          return;
        }
        // flight mode: a square click lands there (or refuses on an
        // occupied square with the cancel sound). Unreachable for real
        // clicks (the window capture listener + the trigger override
        // handle them) — this is the programmatic fallback.
        if (this.__skyEscort === true) return;
        const occupied = (square?.plantInSquare ?? []).some(
          (p) => p && p !== this && isAlive(p));
        if (square && (!occupied || skyOverlapAllowed())) {
          skyGuidedLand(this, square);
        } else {
          try { sounds?.playSniperPlantCancelSound?.(); } catch { /* ignore */ }
        }
      } catch (error) {
        logAt("warn", `skyshooter_mgp relocate failed: ${error}`);
      }
    };

    // Suppress the native isFloating recompute while selecting/leaping,
    // otherwise the forced hover is undone the frame the Fly anim ends.
    safeWrapMethod(ctx, {
      target: skyProto,
      methodName: "specialPeashooterUpdateEarly",
      priority: 999,
      handler({ thisArg, args, callNext }) {
        if (Number(thisArg?.ID) === SKYSHOOTER_MGP_ID &&
            (thisArg.__skyLocating === true || thisArg.__skyLanding === true)) return;
        return callNext(...args);
      },
    });

    // Arrival. In flight-follow mode arrival does NOT end anything —
    // the plant keeps hovering and accepting steering clicks. Outside
    // the mode (a one-shot relocate tail or an exit issued mid-flight),
    // a mid-shot landing is postponed until the shot completes so the
    // Land oneshot can't cut the shoot anim and eat the pea.
    safeWrapMethod(ctx, {
      target: skyProto,
      methodName: "onLeapEnd",
      priority: 999,
      handler({ thisArg, args, callNext }) {
        const result = callNext(...args);
        try {
          if (Number(thisArg?.ID) !== SKYSHOOTER_MGP_ID) return result;
          if (thisArg.__skyLocating === true) {
            // Stay in flight mode; re-arm the click-to-land cooldown.
            thisArg.__skyArriveAt = Date.now();
            return result;
          }
          if (thisArg.shooting === true && !thisArg.fooding) {
            thisArg.__skyPendingLand = true;
          } else {
            skyFlagsOff(thisArg);
          }
        } catch { /* ignore */ }
        return result;
      },
    });

    // Stall probe on the native cycle too (runs when no leapTween).
    // Also: substitute a wall-clock dt when the engine hands in 0 (the
    // scheduler-skip + direct-drive pattern freezes the countdown), and
    // self-heal a disabled component while a level is running.
    safeWrapMethod(ctx, {
      target: skyProto,
      methodName: "specialPlantUpdate",
      priority: 998,
      handler({ thisArg, args, callNext }) {
        try {
          if (Number(thisArg?.ID) === SKYSHOOTER_MGP_ID && !thisArg.dead) {
            if (thisArg.enabled === false && LevelPlay?.gaming !== false) {
              if (thisArg.__skyEnableHealLogged !== true) {
                thisArg.__skyEnableHealLogged = true;
                logAt("info", `skyshooter_mgp component was disabled — re-enabled (sq=${thisArg.plantInLnC?.lIndex},${thisArg.plantInLnC?.cIndex})`);
              }
              try { thisArg.enabled = true; } catch { /* ignore */ }
            }
            if (!(Number(args?.[0]) > 0)) {
              const fixed = [skyWallDt(thisArg, args?.[0])].concat(args?.slice(1) ?? []);
              return callNext(...fixed);
            }
          }
        } catch { /* ignore */ }
        return callNext(...args);
      },
    });

    // Relocation attack continuity. Plant's update skips the WHOLE
    // specialPlantUpdate (shootCD countdown + detect + firing) while
    // leapTween is set, which is what silences the plant mid-flight.
    // specialPlantUpdateForce runs every frame regardless, so the
    // peashooter cycle is replicated here during leaps. Peas spawn from
    // peaSpawnpoint's world position, so mid-air shots fire from the
    // plant's actual position. Also settles a postponed landing once
    // the in-progress shot completes.
    safeWrapMethod(ctx, {
      target: skyProto,
      methodName: "specialPlantUpdateForce",
      priority: 999,
      handler({ thisArg, args, callNext }) {
        const result = callNext(...args);
        try {
          if (Number(thisArg?.ID) !== SKYSHOOTER_MGP_ID) return result;
          if (thisArg.dead) return result;
          // Same self-heal as the native cycle, but THIS path runs even
          // when the component is disabled (the direct anim driver calls
          // specialPlantUpdateForce regardless), so a persistently
          // disabled component can still be rescued here. Separate log
          // flag to tell which path observed the disability.
          if (thisArg.enabled === false && LevelPlay?.gaming !== false) {
            if (thisArg.__skyEnableHealLoggedForce !== true) {
              thisArg.__skyEnableHealLoggedForce = true;
              logAt("info", `skyshooter_mgp component was disabled — re-enabled @force (sq=${thisArg.plantInLnC?.lIndex},${thisArg.plantInLnC?.cIndex})`);
            }
            try { thisArg.enabled = true; } catch { /* ignore */ }
          }
          skyTweenWatchdog(thisArg);
          // ---- v1.7.2: render-order lift over the mower column ----
          // The whole Squares container renders below every lane node, so
          // a plant node can never render above prjLayer content (mowers,
          // projectiles, the GuacodileMower PF form) no matter how its
          // siblings are ordered. While this plane's sprite sits over the
          // mower column — hovering (__skyMowerHover), parked after a
          // mower landing, or gliding there — reparent its node into the
          // lane's prjLayer top, the same state engine water plants use;
          // restore it under its square's plantPoint when it leaves. Final
          // order: vanilla mower < guac PF form < this plane.
          try {
            if (Number(thisArg?.ID) === SKYSHOOTER_MGP_ID && !thisArg.dead) {
              const skySq = thisArg.plantInLnC;
              const skyWp = thisArg.worldPosition;
              const skySq00 = Square?.Square00?.worldPosition;
              const skySw = Number(Square?.SquareWidth);
              const overMower = skySq && skyWp && skySq00 && Number.isFinite(skySw) && skySw > 0 &&
                Number(skySq.cIndex) === 0 && Number(skySq.lIndex) >= 0 &&
                skyWp.x < skySq00.x - skySw * 0.45;
              const layer = thisArg.inLane?.prjLayer;
              if (overMower && layer && thisArg.node) {
                if (thisArg.node.parent !== layer) thisArg.node.setParent(layer, true);
                const kids = layer.children;
                if (kids && kids[kids.length - 1] !== thisArg.node) {
                  thisArg.node.setSiblingIndex(kids.length - 1);
                }
                thisArg.__skyNodeLifted = true;
              } else if (thisArg.__skyNodeLifted === true) {
                thisArg.__skyNodeLifted = false;
                if (thisArg.node && layer && thisArg.node.parent === layer) {
                  const home = thisArg.plantInLnC?.plantPoint;
                  if (home) {
                    thisArg.node.setParent(home, true);
                    if (thisArg.body) thisArg.body.setParent(thisArg.node, true);
                  }
                }
              }
            }
          } catch { /* ignore */ }
          // args[2] is the engine's speed scale (shouldSpeedScale): the
          // native cycle fires only while it is > 0, so mirror that here.
          const speedScale = Number(args?.[2]);
          const dt = skyWallDt(thisArg, args?.[0]);
          if (thisArg.leapTween && !thisArg.fooding && speedScale > 0) {
            if (thisArg.shootCD > 0) thisArg.shootCD -= dt;
            if (thisArg.shootCD <= 0 && thisArg.detectNow?.() !== false) {
              thisArg.shootCD = 0;
              thisArg._detect?.();
            }
          }
          if (thisArg.__skyPendingLand === true &&
              thisArg.shooting !== true && !thisArg.fooding) {
            thisArg.__skyPendingLand = false;
            const square = thisArg.plantInLnC;
            const st = square?.getSquareType?.();
            const onGround = (st === SquareType?.solid || st === SquareType?.deck) &&
              !(square?.TrapTiles?.length);
            skyFlagsOff(thisArg);
            if (onGround && thisArg.isFloating) thisArg.isFloating = false; // Land
          }
          // AirRaid-style cursor follow / escort auto-pilot (v1.8.0).
          skyFollowTick(thisArg);
        } catch { /* ignore */ }
        return result;
      },
    });

    // Plant food. In flight mode the plant must NOT exit/land before
    // the native food() runs — the food animation branch is picked from
    // foodAnimationName, which only points at Food_Sky while isFloating
    // is true (that was the "ground branch over ground squares" bug).
    // So: stay airborne, keep the mode, and re-arm the UI select state
    // on food end so steering continues seamlessly. Outside flight mode
    // the selection is cancelled as before.
    safeWrapMethod(ctx, {
      target: skyProto,
      methodName: "specialPlantFood",
      priority: 998,
      handler({ thisArg, args, callNext }) {
        if (Number(thisArg?.ID) === SKYSHOOTER_MGP_ID) {
          try {
            if (thisArg.__skyLocating === true) {
              thisArg.isFloating = true; // no-op when already floating
              thisArg.__skyLastAct = Date.now();
            } else {
              skyCancelSelection(thisArg);
            }
          } catch { /* ignore */ }
        }
        return callNext(...args);
      },
    });
    // PF normally resets the UI to index -1 (PF hand behaves like a
    // card). Restore the sniper select state so the flight-follow mode
    // survives the food; the invisible locator was destroyed with the
    // PF hand visuals, so clear the stale reference.
    safeWrapMethod(ctx, {
      target: skyProto,
      methodName: "specialPlantFoodEnd",
      priority: 999,
      handler({ thisArg, args, callNext }) {
        const result = callNext(...args);
        try {
          if (Number(thisArg?.ID) !== SKYSHOOTER_MGP_ID) return result;
          // Post-PF gap trim. The volley fired right before PF left
          // shootCD high; the native cycle then waits a whole interval
          // after the food anim before the first normal volley — observed
          // as a ~1.5s "random silence" after every auto-PF. Zero the
          // cooldown at food end so the next volley is immediate.
          try { thisArg.shootCD = 0; } catch { /* ignore */ }
          if (thisArg.__skyLocating !== true || thisArg.dead) return result;
          const ui = UIInGame?.component;
          if (ui && ui.index === -1) {
            ui.currentSniperPlant = thisArg;
            ui.index = -4;
          }
          thisArg.locatorNode = null;
        } catch { /* ignore */ }
        return result;
      },
    });
    safeWrapMethod(ctx, {
      target: skyProto,
      methodName: "specialPlantOnSheepend",
      priority: 999,
      handler({ thisArg, args, callNext }) {
        if (Number(thisArg?.ID) === SKYSHOOTER_MGP_ID) {
          try { skyCancelSelection(thisArg); } catch { /* ignore */ }
        }
        return callNext(...args);
      },
    });
    safeWrapMethod(ctx, {
      target: skyProto,
      methodName: "specialPlantDie",
      priority: 999,
      handler({ thisArg, args, callNext }) {
        if (Number(thisArg?.ID) === SKYSHOOTER_MGP_ID) {
          try { skyFlagsOff(thisArg); } catch { /* ignore */ }
        }
        return callNext(...args);
      },
    });
  } else {
    logAt("warn", "skyshooter_mgp relocate unavailable (SkyshooterPlant/SniperPlant missing)");
  }


  // ------------------------------------------------------------------
  // 4b) firepeashooter_mgp (217): plant food also casts Torchwood's
  //    death burn (jalapeno.burnFromLnC, 450 dmg / 5s row fire) on
  //    every lane of its column.
  // ------------------------------------------------------------------
  const FIRE_MGP_ID = 217;
  safeWrapMethod(ctx, {
    target: FirePeashooterPlant?.prototype,
    methodName: "specialPlantFood",
    priority: 999,
    handler({ thisArg, args, callNext }) {
      const result = callNext(...args);
      try {
        if (Number(thisArg?.ID) !== FIRE_MGP_ID || thisArg.fooding !== true) return result;
        const burn = jalapenoUtils?.burnFromLnC;
        if (typeof burn !== "function") {
          logAt("warn", "fire_mgp burn unavailable: jalapeno export missing");
          return result;
        }
        const originColumn = Number(thisArg?.plantInLnC?.cIndex ?? thisArg?.inLnC?.cIndex);
        let burned = 0;
        for (const square of Array.from(Square?.getAllLnC?.() ?? [])) {
          if (Number(square?.cIndex) !== originColumn) continue;
          try {
            // isDPS=true: 90 damage per second for 5s (450 total, same as
            // the old one-shot) while a zombie stands in the fire.
            burn(square, 90, true, 5, 10, 0, 3, 9, 9, [], 0, false, true);
            burned++;
          } catch (error) {
            logAt("warn", `fire_mgp burn failed: ${error}`);
          }
        }
        logAt("info", `fire_mgp torchwood burn x${burned} (column ${originColumn})`);
      } catch (error) {
        logAt("warn", `fire_mgp burn failed: ${error}`);
      }
      return result;
    },
  });

  // 4c) fire_mgp thaw aura v1.1.1 buff: fire plants normally pulse warmth
  //     through LnC.plantHeat, whose range is hardcoded to 3x3 (melts ice
  //     tiles / hot-potato tombstones / iceblock prep in get3x3, and thaws
  //     ice-armored zombies in a 3x3 rectangle). When the pulsing plant is
  //     a fire_mgp, apply the same effects to the ENTIRE lawn instead.
  const LnCCls = getEngineModuleExport("chunks:///_virtual/LnC.ts", "LnC");
  const ZombieDamageDetails =
    getEngineModuleExport("chunks:///_virtual/CharacterManager.ts", "ZombieDamageDetails");
  const heatParticleFx = getEngineModuleExport("chunks:///_virtual/Particles.ts", "particle");
  const fireMgpFullBoardHeat = (square, warming) => {
    let effected = false;
    try {
      const lanes = new Set();
      for (const s of Array.from(Square?.getAllLnC?.() ?? [])) {
        if (s?.inLane) lanes.add(s.inLane);
        if (s?.iceTile) {
          try { s.iceTile.die(); effected = true; } catch { /* ignore */ }
        }
        if (s?.tombstone?.hotpotato) {
          try {
            const dmg = typeof ZombieDamageDetails === "function"
              ? new ZombieDamageDetails(warming.GridItemDamage) : null;
            s.tombstone.dealDamage(dmg);
            effected = true;
          } catch { /* ignore */ }
        }
        if (s?.iceblockPrepareLevel) {
          try { s.iceblockPrepareLevel--; effected = true; } catch { /* ignore */ }
        }
      }
      // Thaw every ice-armored zombie on the lawn (native only thaws 3x3).
      const thawDmg = typeof ZombieDamageDetails === "function"
        ? new ZombieDamageDetails(0, true, false) : null;
      for (const lane of lanes) {
        try {
          for (const z of lane.zombiePool?.() ?? []) {
            if (z?.armors?.[0]?.isIce) {
              try { z.dealDamageAccordingToBowlingLevel?.(1, thawDmg); effected = true; }
              catch { /* ignore */ }
            }
          }
        } catch { /* ignore */ }
      }
      if (effected) {
        const node = instantiatePooly?.(heatParticleFx?.plantHeat?.());
        const host = square?.node ?? square?.inLane?.node;
        const layer = square?.inLane?.prjLayer ?? host?.parent;
        if (node && layer) {
          node.parent = layer;
          if (host?.worldPosition) {
            node.worldPosition = host.worldPosition.clone?.() ?? host.worldPosition;
          }
        }
      }
    } catch (error) {
      logAt("warn", `fire_mgp full-board heat failed: ${error}`);
    }
    return effected;
  };
  safeWrapMethod(ctx, {
    target: LnCCls?.prototype,
    methodName: "plantHeat",
    priority: 999,
    handler({ thisArg, args, callNext }) {
      try {
        for (const p of thisArg?.plantInSquare ?? []) {
          if (Number(p?.ID) === FIRE_MGP_ID && isAlive(p)) {
            return fireMgpFullBoardHeat(thisArg, args?.[0]);
          }
        }
      } catch { /* fall through to native */ }
      return callNext(...args);
    },
  });

  // ------------------------------------------------------------------
  // 4c) goopeashooter_mgp / poisonpeashooter_mgp (218): plant food
  //    rolls a slow-only goo ball (no poison DoT, knockback kept) down
  //    every lane except its own, starting at the leftmost column.
  //    Uses the native PrjFunctions.shootOnePea, same as the original
  //    GooPeashooter food_prj, with a custom pea_goo_pf_nodmg type.
  // ------------------------------------------------------------------
  const GOO_MGP_ID = 218;
  // v1.1.0: the v1.5.8 armor-only bonus (500 damage to armors) is REMOVED.
  // Instead, every zombie touched by a custom PF goo ball is slowed for
  // 120s, and the same 120s slow extends to the NATIVE pea_goo_pf ball
  // the MGP rolls on its own lane (a normal goo peashooter's own PF is
  // untouched). Three channels, all prototype-level, no instance method
  // patching:
  //   1. Direct hits: spawned balls are tagged (__gooMgpSlow). The
  //      goopeaFoodPrj.detectEnemy wrap snapshots dealtZombies.length
  //      before the native rolling-collision pass and applies
  //      zombie.setSapfling(120) to every entry it appended (zombies and
  //      tombstones share that array; setSapfling is absent on
  //      tombstones, hence the optional call).
  //   2. Custom-ball trail: pea_goo_pf_nodmg spawns the goo_slowonly
  //      tile liquid. The BALL's own Poison is 0 DPS (ProjectileProps) so
  //      the direct hit applies NO poison — important because the engine's
  //      setPoison merge (new DPS = incoming DPS >= old DPS ? incoming :
  //      OLD DURATION) turns any pre-existing poison into a death spiral
  //      when a long-duration trail refreshes it. The trail itself runs
  //      SapflingDuration 120 in TileLiquidProps.json: it natively applies
  //      setPoison(0.001, 120) — the purple "poisoned" tint the goo slow
  //      is recognized by, at ~0 total damage — plus setSapfling(120).
  //      On a clean zombie that merge is stable (0.001 >= 0.001), so no
  //      spiral. The 120s sapfling is ALSO re-applied per frame by the
  //      GooTileLiquid wrap for every liquid a tagged ball creates.
  //   3. Native-ball trail (own lane): same wrap, same flag — the
  //      liquid's own props are NOT touched: the native goo liquid
  //      couples its poison duration to SapflingDuration, so rewriting
  //      the prop would also turn the trail poison into a 120s DoT. The
  //      flag is cleared on liquid enable (pool reuse).
  const GOO_SLOW_SECONDS = 120;
  const gooShotClass = engine.getClassByName?.("goopeaFoodPrj");
  const gooLiquidClass = engine.getClassByName?.("GooTileLiquid");
  // Lane/time window opened while a goo MGP's plant food runs. The native
  // pea_goo_pf ball on the MGP's own lane spawns from the food_prj
  // animation event shortly after specialPlantFood; while the window is
  // open the shootOnePea wrap below tags that ball __gooMgpSlow.
  let gooPfWindow = null;
  if (gooShotClass?.prototype) {
    safeWrapMethod(ctx, {
      target: gooShotClass.prototype,
      methodName: "detectEnemy",
      priority: 999,
      handler({ thisArg, args, callNext }) {
        const prevLen = Array.isArray(thisArg?.dealtZombies)
          ? thisArg.dealtZombies.length
          : 0;
        const result = callNext(...args);
        try {
          const slow = Number(thisArg?.__gooMgpSlow);
          if (!(slow > 0)) return result;
          const list = thisArg?.dealtZombies;
          if (Array.isArray(list)) {
            for (let i = prevLen; i < list.length; i++) {
              try { list[i]?.setSapfling?.(slow); } catch { /* tombstone etc. */ }
            }
          }
          // Trail: flag the liquid currently under the ball so the
          // GooTileLiquid wrap upgrades its sapfling to 120s.
          const liquid = thisArg?.currentTileLiquid;
          if (liquid && liquid.__gooMgpSlowSrc !== true) {
            try { liquid.__gooMgpSlowSrc = true; } catch { /* ignore */ }
          }
        } catch { /* ignore */ }
        return result;
      },
    });
    // Pre-pool cleanup: clear the tag on every despawn path so a recycled
    // component (native pea_goo_pf or the next custom ball) starts clean.
    safeWrapMethod(ctx, {
      target: gooShotClass.prototype,
      methodName: "lateUpdateDestroy",
      priority: 999,
      handler({ thisArg, args, callNext }) {
        try {
          if (Number(thisArg?.__gooMgpSlow) > 0) thisArg.__gooMgpSlow = 0;
        } catch { /* ignore */ }
        return callNext(...args);
      },
    });
  } else {
    logAt("warn", "goo_mgp slow unavailable (goopeaFoodPrj class missing)");
  }
  if (gooLiquidClass?.prototype) {
    // Pool-reuse guard: a recycled liquid must not keep the upgrade.
    safeWrapMethod(ctx, {
      target: gooLiquidClass.prototype,
      methodName: "specialTileLiquidOnEnable",
      priority: 999,
      handler({ thisArg, args, callNext }) {
        try { thisArg.__gooMgpSlowSrc = false; } catch { /* ignore */ }
        return callNext(...args);
      },
    });
    // 120s sapfling re-application for flagged liquids only; native
    // poison timing untouched.
    safeWrapMethod(ctx, {
      target: gooLiquidClass.prototype,
      methodName: "specialTileLiquidUpdate",
      priority: 999,
      handler({ thisArg, args, callNext }) {
        const result = callNext(...args);
        try {
          if (thisArg?.__gooMgpSlowSrc !== true) return result;
          const rec = thisArg.bodyRec;
          const lane = thisArg.inLane;
          if (!rec || !lane) return result;
          for (const z of lane.zombiePool?.() ?? []) {
            try {
              if (!z?.flying && rec.judgeCrossRec(z.bodyRecReal)) {
                z.setSapfling?.(GOO_SLOW_SECONDS);
              }
            } catch { /* ignore */ }
          }
        } catch { /* ignore */ }
        return result;
      },
    });
  } else {
    logAt("warn", "goo_mgp trail slow unavailable (GooTileLiquid class missing)");
  }
  // Tag the native pea_goo_pf ball rolled on the MGP's own lane while the
  // window is open. shootOnePea resolves to the projectile component; the
  // lane check (inLnC.lIndex vs the window row) scopes it to the MGP's
  // lane. The module export object must be writable for the wrap —
  // probed first, warned loudly if not.
  if (PrjFunctions && typeof PrjFunctions.shootOnePea === "function") {
    let shootOnePeaWritable = false;
    try {
      const probeFn = PrjFunctions.shootOnePea;
      PrjFunctions.shootOnePea = probeFn;
      shootOnePeaWritable = PrjFunctions.shootOnePea === probeFn;
    } catch { shootOnePeaWritable = false; }
    if (shootOnePeaWritable) {
      safeWrapMethod(ctx, {
        target: PrjFunctions,
        methodName: "shootOnePea",
        priority: 999,
        handler({ thisArg, args, callNext }) {
          const win = gooPfWindow;
          const tagNative = args?.[0] === "pea_goo_pf" &&
            !!win && Date.now() < win.until;
          const result = callNext(...args);
          if (tagNative && result && typeof result.then === "function") {
            result.then((shot) => {
              try {
                if (!shot || Number(shot?.inLnC?.lIndex) !== win.row) return;
                shot.__gooMgpSlow = GOO_SLOW_SECONDS;
              } catch { /* ignore */ }
            }).catch?.(() => { });
          }
          return result;
        },
      });
    } else {
      logAt("warn", "goo_mgp native-ball slow unavailable (PrjFunctions.shootOnePea not writable)");
    }
  } else {
    logAt("warn", "goo_mgp native-ball slow unavailable (PrjFunctions.shootOnePea missing)");
  }
  // Feature 4 prerequisite: the leftmost goo minion (GooPeashooter, 206) of
  // a lane, if any. Columns run 0..8 left to right, so the first hit is the
  // leftmost one.
  const GOO_MINION_ID = 206;
  const gooHelperInLane = (lane) => {
    try {
      for (let col = 0; col <= 8; col++) {
        const square = Square?.getLnC?.(lane, col);
        for (const p of square?.plantInSquare ?? []) {
          if (p && !p.dead && Number(p.ID) === GOO_MINION_ID) return p;
        }
      }
    } catch { /* ignore */ }
    return null;
  };

  safeWrapMethod(ctx, {
    target: GooPeashooterPlant?.prototype,
    methodName: "specialPlantFood",
    priority: 999,
    handler({ thisArg, args, callNext }) {
      try {
        // Open the window BEFORE callNext: the native giant ball on the
        // MGP's own lane spawns from the Food animation event right after.
        if (Number(thisArg?.ID) === GOO_MGP_ID) {
          const row = Number(thisArg?.plantInLnC?.lIndex ?? thisArg?.inLnC?.lIndex);
          if (Number.isInteger(row)) {
            gooPfWindow = { row, until: Date.now() + 8000 };
          }
        }
      } catch { /* ignore */ }
      const result = callNext(...args);
      try {
        if (Number(thisArg?.ID) !== GOO_MGP_ID || thisArg.fooding !== true) return result;
        const shoot = PrjFunctions?.shootOnePea;
        if (typeof shoot !== "function" || !Vec2 || !CharacterType) {
          logAt("warn", "goo_mgp roll unavailable (PrjFunctions/Vec2/CharacterType missing)");
          return result;
        }
        const ownLane = Number(thisArg?.plantInLnC?.lIndex ?? thisArg?.inLnC?.lIndex);
        let rolled = 0;
        let linked = 0;
        for (const [lane, square] of leftmostSquaresByLane()) {
          if (lane === ownLane) continue;
          // Feature 4: a goo minion living on this lane takes the plant food
          // instead of the rolling goo ball — the leftmost one casts.
          const helper = gooHelperInLane(lane);
          if (helper) {
            try {
              if (helper.foodable !== false && helper.fooding !== true &&
                  helper.food?.() === true) {
                linked++;
                continue;
              }
            } catch { /* fall through to the rolling ball */ }
          }
          const layer = square?.inLane?.prjLayer;
          if (!layer) continue;
          try {
            const spawned = shoot.call(
              PrjFunctions,
              "pea_goo_pf_nodmg",
              new Vec2(square.node.worldPosition.x, square.node.worldPosition.y),
              0,
              layer,
              new Vec2(5, 0),
              CharacterType.zombie,
              thisArg.MintBoosted,
            );
            // shootOnePea resolves to the goopeaFoodPrj component (the
            // prefab is shared with native pea_goo_pf). Just tag it — the
            // prototype-level detectEnemy wrap does the slowing, no
            // instance method patching, nothing to leak through the pool.
            Promise.resolve(spawned)?.then?.((shot) => {
              if (!shot) return;
              shot.__gooMgpSlow = GOO_SLOW_SECONDS;
            })?.catch?.(() => { });
            rolled++;
          } catch (error) {
            logAt("warn", `goo_mgp roll (lane ${lane}) failed: ${error}`);
          }
        }
        logAt("info", `goo_mgp rolled ${rolled} slow-only goo ball(s), ${linked} goo minion(s) cast their own plant food`);
      } catch (error) {
        logAt("warn", `goo_mgp roll failed: ${error}`);
      }
      return result;
    },
  });

  // ------------------------------------------------------------------
  // 5) splitpea_mgp: plant food links split peas on the lawn.
  //    v1.1.1 nerf: was "EVERY split pea on the lawn". Now column-first
  //    picking: own column entirely, then nearest columns; per-row cap 3
  //    (splitpea_mgp itself counts); at most 14 linked plants (self
  //    excluded — its own plant food is native). Ideal layout = own
  //    column + exactly 2 extra columns.
  // ------------------------------------------------------------------
  const SPLITPEA_MGP_ID = 225;
  const SPLITPEA_LINK_IDS = new Set([61, 225]);
  const SPLITPEA_LINK_TOTAL = 14; // linked plants, self excluded
  const SPLITPEA_ROW_CAP = 3;     // per row, incl. self
  safeWrapMethod(ctx, {
    target: SplitPeaPlant?.prototype,
    methodName: "specialPlantFood",
    priority: 999,
    handler({ thisArg, args, callNext }) {
      if (Number(thisArg?.ID) !== SPLITPEA_MGP_ID) return callNext(...args);
      const result = callNext(...args);
      try {
        if (thisArg.fooding !== true) return result;
        const origin = thisArg.plantInLnC ?? thisArg.inLnC;
        if (!Number.isInteger(origin?.lIndex) || !Number.isInteger(origin?.cIndex)) return result;
        // Group candidates by column, nearest row first inside a column.
        const byCol = new Map();
        for (const square of Array.from(Square?.getAllLnC?.() ?? [])) {
          if (!Number.isInteger(square?.lIndex) || !Number.isInteger(square?.cIndex)) continue;
          for (const target of square.plantInSquare ?? []) {
            if (!SPLITPEA_LINK_IDS.has(Number(target?.ID))) continue;
            if (target === thisArg) continue;
            if (!isAlive(target) || target.fooding || !target.foodable ||
                target.sheepend || target.leapTween) continue;
            if (!byCol.has(square.cIndex)) byCol.set(square.cIndex, []);
            byCol.get(square.cIndex).push({ target, lIndex: square.lIndex });
          }
        }
        for (const list of byCol.values()) {
          list.sort((a, b) =>
            Math.abs(a.lIndex - origin.lIndex) - Math.abs(b.lIndex - origin.lIndex));
        }
        const columns = Array.from(byCol.keys())
          .sort((a, b) => Math.abs(a - origin.cIndex) - Math.abs(b - origin.cIndex));
        // Self occupies one slot in its own row.
        const rowCounts = new Map([[origin.lIndex, 1]]);
        const picked = [];
        for (const col of columns) {
          for (const cand of byCol.get(col)) {
            if (picked.length >= SPLITPEA_LINK_TOTAL) break;
            const rowCount = rowCounts.get(cand.lIndex) ?? 0;
            if (rowCount >= SPLITPEA_ROW_CAP) continue;
            picked.push(cand.target);
            rowCounts.set(cand.lIndex, rowCount + 1);
          }
          if (picked.length >= SPLITPEA_LINK_TOTAL) break;
        }
        let linked = 0;
        for (const target of picked) {
          seaLinkDepth++;
          try {
            if (target.food?.() === true) linked++;
          } catch (error) {
            logAt("warn", `splitpea_mgp linked plant food failed: ${error}`);
          } finally {
            seaLinkDepth--;
          }
        }
        if (linked > 0) logAt("info", `splitpea_mgp linked ${linked} split pea(s)`);
      } catch (error) {
        logAt("warn", `splitpea_mgp link failed: ${error}`);
      }
      return result;
    },
  });

  // ------------------------------------------------------------------
  // 5a2) aura arrows visual machinery (shared) + primalpeashooter_mgp
  //    (220) EXTRA plant-food meteor shower.
  //    v1.6.0: the primal MGP attack-speed aura is REMOVED (no more
  //    shouldSpeedScale wrap). The MintFX floating-arrow effect it used
  //    is kept here as a generic syncAuraArrows(plant) helper — the
  //    snappea_mgp digestion aura (5d2) reuses it. Primal MGP's native
  //    PF (45-degree scatter) is untouched; on top of it the plant food
  //    ADDITIONALLY drops a meteor shower: MeteorFlower's PF schedules
  //    6 meteors (0.3s apart), so the primal shower drops 12, each on a
  //    random lawn square, reusing the native "meteor" projectile and
  //    moltenpool liquid.
  // ------------------------------------------------------------------
  const PRIMAL_MGP_ID = 220;
  // --- aura visual: floating MintFX arrows, same construction as the
  //    source mod's sea aura (borrowed from the mint-effect prefab so no
  //    new art is shipped). Green tint marks the buff.
  const Character =
    getEngineModuleExport("chunks:///_virtual/Character.ts", "Character") ??
    engine.getClassByName?.("Character");
  const Node = cc?.Node;
  const AuraDisplay = [
    engine.getCc?.()?.internal?.ArmatureDisplay,
    engine.getClassByName?.("dragonBones.ArmatureDisplay"),
    engine.getCc?.()?.dragonBones?.ArmatureDisplay,
  ].find((candidate) => typeof candidate === "function" &&
    typeof candidate.prototype?.armature === "function" &&
    typeof candidate.prototype?.playAnimation === "function") ?? null;
  const getPlantArmatureDisplay = (plant) => {
    try {
      return plant?.anmControl?.db ?? plant?.db ?? null;
    } catch {
      return null;
    }
  };
  const safelyRetireVisual = (label, action) => {
    try { action(); } catch (error) { logAt("warn", `${label}: ${error}`); }
  };
  const auraArrowVisuals = new Map();
  const auraArrowDisplayOwners = new WeakMap();
  let auraArrowSeed = 0x6d2b79f5;
  const auraArrowRandom = () => {
    auraArrowSeed = (Math.imul(auraArrowSeed, 1664525) + 1013904223) >>> 0;
    return auraArrowSeed / 4294967296;
  };
  const disposeAuraArrows = (state) => {
    state.active = false;
    for (const [bone, x, y] of state.bones.splice(0)) {
      safelyRetireVisual("aura arrows bone restoration", () => {
        bone.offset.x = x; bone.offset.y = y; bone.invalidUpdate?.();
      });
    }
    for (const [slot, descriptor] of state.guards.splice(0)) {
      safelyRetireVisual("aura arrows slot restoration", () => {
        if (descriptor) Object.defineProperty(slot, "_setDisplayIndex", descriptor);
        else delete slot._setDisplayIndex;
      });
    }
    safelyRetireVisual("aura arrows node retirement", () => state.node?.destroy?.());
    state.node = null;
    for (const asset of state.assets.splice(0)) {
      safelyRetireVisual("aura arrows asset release", () => asset.decRef?.(false));
    }
  };
  const retireAuraArrows = (plant) => {
    const state = auraArrowVisuals.get(plant);
    if (!state) return;
    auraArrowVisuals.delete(plant);
    if (auraArrowDisplayOwners.get(state.display) === plant) {
      auraArrowDisplayOwners.delete(state.display);
    }
    disposeAuraArrows(state);
  };
  const syncAuraArrows = (plant, yOffset = 0) => {
    const display = getPlantArmatureDisplay(plant);
    let state = auraArrowVisuals.get(plant);
    if (state && state.display !== display) { retireAuraArrows(plant); state = null; }
    if (state) return;
    state = { display, assets: [], guards: [], bones: [], node: null, active: true };
    auraArrowVisuals.set(plant, state);
    if (display) {
      const old = auraArrowDisplayOwners.get(display);
      if (old) retireAuraArrows(old);
      auraArrowDisplayOwners.set(display, plant);
    }
    try {
      if (!AuraDisplay || typeof Node !== "function" || !display?.node) return;
      const prefab = heatParticleFx?.mintEffect?.();
      const source = prefab?.data?.getComponentsInChildren?.(AuraDisplay)?.[0] ??
        prefab?.data?.getComponent?.(Character)?.db;
      if (!source?.dragonAsset || !source?.dragonAtlasAsset) return;
      for (const asset of [source.dragonAsset, source.dragonAtlasAsset]) {
        asset.addRef?.(); state.assets.push(asset);
      }
      const node = new Node("Aura arrows"); state.node = node;
      node.parent = display.node; node.layer = display.node.layer; node.setPosition?.(0, yOffset, 0);
      const aura = node.addComponent(AuraDisplay);
      aura.setAnimationCacheMode?.(0);
      aura.dragonAsset = source.dragonAsset;
      aura.dragonAtlasAsset = source.dragonAtlasAsset;
      aura.armatureName = "MintFX";
      const slots = aura.armature()?.getSlots?.() ?? [];
      if (!slots.some((slot) => slot.name === "icon")) throw Error("MintFX icon slot missing");
      const arrowNames = new Set(["icon", "icon1", "icon3", "icon4"]);
      for (const slot of slots) if (arrowNames.has(slot.name)) {
        const bone = slot.parent;
        if (bone?.offset && !state.bones.some((entry) => entry[0] === bone)) {
          state.bones.push([bone, bone.offset.x, bone.offset.y]);
          bone.offset.x += (auraArrowRandom() - 0.5) * 24;
          bone.offset.y += (auraArrowRandom() - 0.5) * 12;
          bone.invalidUpdate?.();
        }
      }
      for (const slot of slots) if (!arrowNames.has(slot.name)) {
        state.guards.push([slot, Object.getOwnPropertyDescriptor(slot, "_setDisplayIndex")]);
        const baseIdx = slot._setDisplayIndex;
        if (typeof baseIdx !== "function") throw Error("MintFX slot masking unavailable");
        slot._setDisplayIndex = function (index, ...rest) {
          const owned = state.active && auraArrowVisuals.get(plant) === state &&
            auraArrowDisplayOwners.get(display) === plant &&
            getPlantArmatureDisplay(plant) === display;
          return baseIdx.call(this, owned ? -1 : index, ...rest);
        };
        slot._setDisplayIndex(-1, true);
      }
      aura.timeScale = 0.5;
      if (typeof Color === "function") aura.color = new Color(175, 255, 190, 185);
      aura.playAnimation("Spawn", 0);
    } catch (error) {
      // Retain the failed state to avoid per-frame retries, but release
      // everything partially created.
      disposeAuraArrows(state);
      logAt("warn", `aura arrows unavailable: ${error}`);
    }
  };

  // Primal MGP plant food: meteor shower. MeteorFlower's own PF schedules
  // 6 meteors (this.schedule(cb, 0.3, 5, 0.1) = 6 ticks), so the primal
  // shower drops 12 — one every 0.3s onto a random lawn square, reusing
  // the native "meteor" projectile + moltenpool liquid exactly like
  // MeteorFlower._throw (minus the dinosaur-pool charm clear, irrelevant
  // for a PF summon).
  // v1.6.6 pacing: 24 meteors drop 0.2s apart when the PF starts; the
  // moment the PF ends (native foodEnd for this plant), whatever is still
  // queued lands within the FOLLOWING 0.5s — so the shower always spans
  // PF duration + 0.5s no matter how long the scatter volley lasts.
  const PRIMAL_METEOR_COUNT = 24;
  const PRIMAL_METEOR_INTERVAL = 0.2;
  const PRIMAL_METEOR_RUSH_MS = 500;
  const primalMeteorStates = new WeakMap();
  const dropPrimalMeteor = (plant) => {
    const squares = Array.from(Square?.getAllLnC?.() ?? []).filter(
      (sq) => sq?.inLane?.prjLayer &&
        (sq?.plantPoint?.worldPosition ?? sq?.node?.worldPosition),
    );
    if (squares.length === 0) return false;
    const square = squares[Math.floor(Math.random() * squares.length)];
    const layer = square.inLane.prjLayer;
    const pt = square.plantPoint?.worldPosition ?? square.node.worldPosition;
    const sw = Number(Square?.SquareWidth) || 0;
    const mint = !!plant?.MintBoosted;
    const spawned = PrjFunctions?.lobOneCabbageOnPos?.call(
      PrjFunctions,
      "meteor",
      new Vec2(pt.x - 10 * sw, pt.y),
      700,
      layer,
      new Vec2(pt.x, pt.y),
      0,
      CharacterType?.zombie,
      45,
      0,
      false,
      mint,
    );
    Promise.resolve(spawned)?.then?.((prj) => {
      prj?.setTileLiquid?.(mint ? "moltenpool_mint" : "moltenpool", 10);
      prj?.judgeInLnC?.();
    })?.catch?.(() => { /* meteor still lands without liquid polish */ });
    return true;
  };
  safeWrapMethod(ctx, {
    target: PrimalPeashooterPlant?.prototype,
    methodName: "specialPlantFood",
    priority: 999,
    handler({ thisArg, args, callNext }) {
      const result = callNext(...args);
      try {
        if (Number(thisArg?.ID) !== PRIMAL_MGP_ID || thisArg.fooding !== true) return result;
        const state = { remaining: PRIMAL_METEOR_COUNT };
        primalMeteorStates.set(thisArg, state);
        const dropNext = () => {
          if (state.remaining <= 0) return;
          state.remaining--;
          try {
            dropPrimalMeteor(thisArg);
          } catch (error) {
            logAt("warn", `primal_mgp meteor drop failed: ${error}`);
          }
          if (state.remaining > 0) {
            ctx.runtime.setTimeout(dropNext, PRIMAL_METEOR_INTERVAL * 1000, { label: "primal_meteor" });
          }
        };
        ctx.runtime.setTimeout(dropNext, 300, { label: "primal_meteor" });
        logAt("info", `primal_mgp meteor shower: ${PRIMAL_METEOR_COUNT} meteors scheduled`);
      } catch (error) {
        logAt("warn", `primal_mgp meteor shower failed: ${error}`);
      }
      return result;
    },
  });
  safeWrapMethod(ctx, {
    target: PrimalPeashooterPlant?.prototype,
    methodName: "foodEnd",
    priority: 999,
    handler({ thisArg, args, callNext }) {
      const result = callNext(...args);
      try {
        if (Number(thisArg?.ID) !== PRIMAL_MGP_ID) return result;
        const state = primalMeteorStates.get(thisArg);
        if (!state || state.remaining <= 0) return result;
        // PF over: land the rest inside the 1s tail, evenly spaced.
        const left = state.remaining;
        state.remaining = 0;
        const per = PRIMAL_METEOR_RUSH_MS / left;
        for (let i = 0; i < left; i++) {
          ctx.runtime.setTimeout(() => {
            try {
              dropPrimalMeteor(thisArg);
            } catch (error) {
              logAt("warn", `primal_mgp meteor rush drop failed: ${error}`);
            }
          }, per * i, { label: "primal_meteor_rush" });
        }
      } catch { /* ignore */ }
      return result;
    },
  });

  // ------------------------------------------------------------------
  // 5b) shadowpeashooter_mgp (223): moonlit (ShadowPowered) form no
  //    longer doubles its plant-food chance; instead its plant food
  //    links shadow plants in the surrounding 3x3: EVERY Gloom Vine
  //    there releases plant food (no quota), plus up to 3 other random
  //    shadow plants. Moonflower is filler only — picked when fewer
  //    than 3 non-moonflower candidates exist.
  // ------------------------------------------------------------------
  const SHADOW_MGP_ID = 223;
  const SHADOW_LINK_MAIN = new Set([
    "shadowpeashooter", "shadowpeashooter_mgp", "nightshade", "dusklobber",
    "grimrose", "murkadamia", "gloomshroom", "shadowshroom", "noctarine",
    "darkmatterdragonfruit",
  ]);
  const SHADOW_LINK_FILLER = new Set(["moonflower"]);
  safeWrapMethod(ctx, {
    target: ShadowPeashooterPlant?.prototype,
    methodName: "specialPlantFood",
    priority: 999,
    handler({ thisArg, args, callNext }) {
      const result = callNext(...args);
      try {
        if (Number(thisArg?.ID) !== SHADOW_MGP_ID || thisArg.fooding !== true) return result;
        if (!thisArg?.ShadowPowered) return result; // moonlit form only
        const origin = thisArg.plantInLnC ?? thisArg.inLnC;
        if (!Number.isInteger(origin?.lIndex) || !Number.isInteger(origin?.cIndex)) return result;
        const main = [], fillers = [], vines = [];
        for (const square of Array.from(Square?.getAllLnC?.() ?? [])) {
          const dl = Number(square?.lIndex) - Number(origin.lIndex);
          const dc = Number(square?.cIndex) - Number(origin.cIndex);
          if (dl < -1 || dl > 1 || dc < -1 || dc > 1) continue;
          // Vines live in vineInSquare, NOT plantInSquare — scan both.
          const occupants = (square.plantInSquare ?? []).concat(square.vineInSquare ?? []);
          for (const target of occupants) {
            if (target === thisArg) continue;
            if (!isAlive(target) || target.fooding || !target.foodable ||
                target.sheepend || target.leapTween) continue;
            const type = target?.Plant_Type;
            if (type === "gloomvine") vines.push(target);
            else if (SHADOW_LINK_MAIN.has(type)) main.push(target);
            else if (SHADOW_LINK_FILLER.has(type)) fillers.push(target);
          }
        }
        shuffleItems(main);
        shuffleItems(fillers);
        const chosen = main.slice(0, 3);
        for (const f of fillers) {
          if (chosen.length >= 3) break;
          chosen.push(f);
        }
        let linked = 0;
        const tryFood = (target) => {
          seaLinkDepth++;
          try {
            if (target.food?.() === true) linked++;
          } catch (error) {
            logAt("warn", `shadow_mgp linked plant food failed: ${error}`);
          } finally {
            seaLinkDepth--;
          }
        };
        vines.forEach(tryFood);  // all Gloom Vines, no quota
        chosen.forEach(tryFood); // up to 3 others, moonflower only as filler
        logAt("info", `shadow_mgp moonlit link: gloomvines=${vines.length}, others=${chosen.length}, pf=${linked}`);
      } catch (error) {
        logAt("warn", `shadow_mgp moonlit link failed: ${error}`);
      }
      return result;
    },
  });

  // Shared engine helper, still used by the threepeater_mgp detector below.
  const Rectangle = getEngineModuleExport(
    "chunks:///_virtual/CharacterManager.ts",
    "Rectangle",
  );

  // ------------------------------------------------------------------
  // 5d) snappea_mgp (229): plant food instantly finishes digestion for
  //    every swallow-type plant on the lawn. Three native chew
  //    implementations are recognised by their state fields:
  //      Chomper   — cds[] countdown + inMouthAmount
  //      Toadstool — zombiesInMouth[] countdown (produces sun per zombie)
  //      SnapPea   — ZombiesChewing[{CD,head}] (heads pop out as peas)
  //    Each is completed through its own native path so visuals/sfx/
  //    rewards behave exactly as if the chew had finished naturally.
  // ------------------------------------------------------------------
  const SNAPPEA_MGP_ID = 229;
  const finishDigestion = (plant) => {
    if (!plant || plant.fooding || !isAlive(plant)) return false;
    try {
      // SnapPea family (snappea / snappea_mgp): zero the chew timers and
      // the native update plays ChewEnd and spits every head as a pea.
      if (plant.chewing && Array.isArray(plant.ZombiesChewing) &&
          plant.ZombiesChewing.length > 0) {
        for (const entry of plant.ZombiesChewing) entry.CD = 0;
        return true;
      }
      // Toadstool: pay out the pending sun and close the mouth natively.
      if (Array.isArray(plant.zombiesInMouth) && plant.zombiesInMouth.length > 0) {
        plant.willProduceCount = (plant.willProduceCount ?? 0) + plant.zombiesInMouth.length;
        plant.zombiesInMouth = [];
        plant.returnToIdle?.();
        plant.anmControl?.playAnimation?.("ChewEnd", 1);
        plant.switching = true;
        return true;
      }
      // Chomper: clear the chew queue and play the native swallow end.
      if (Array.isArray(plant.cds) && plant.cds.length > 0) {
        plant.cds = [];
        plant.inMouthAmount = 0;
        plant.swallowAnimation?.();
        return true;
      }
    } catch (error) {
      logAt("warn", `snappea_mgp digestion finish failed: ${error}`);
    }
    return false;
  };
  safeWrapMethod(ctx, {
    target: SnapPeaPlant?.prototype,
    methodName: "specialPlantFood",
    priority: 999,
    handler({ thisArg, args, callNext }) {
      const result = callNext(...args);
      try {
        if (Number(thisArg?.ID) !== SNAPPEA_MGP_ID || thisArg.fooding !== true) return result;
        let finished = 0;
        for (const square of Array.from(Square?.getAllLnC?.() ?? [])) {
          for (const target of square.plantInSquare ?? []) {
            if (finishDigestion(target)) finished++;
          }
        }
        if (finished > 0) logAt("info", `snappea_mgp finished digestion for ${finished} plant(s)`);
      } catch (error) {
        logAt("warn", `snappea_mgp digestion link failed: ${error}`);
      }
      return result;
    },
  });

  // ------------------------------------------------------------------
  // 5d2) snappea_mgp (229) field aura: while at least one snappea MGP
  //    lives on the lawn, every swallow-type plant digests at 2x speed
  //    (digest time halved). Three native chew implementations, same
  //    recognition as the PF above:
  //      Chomper   — cds[] countdown in specialPlantUpdate
  //      Toadstool — zombiesInMouth[] countdown in specialPlantUpdate
  //      SnapPea   — ZombiesChewing[{CD}] countdown in specialPlantUpdate
  //    Each class's specialPlantUpdate is wrapped: after the native tick
  //    runs with real dt we run a second identical decrement pass (dt
  //    again), including the native side effects when a timer batch
  //    expires (swallow anim / ChewEnd + idle / head-pop trigger), so
  //    the doubled rate goes through each plant's own native finish
  //    path. While the aura is up, ALL swallow plants (digesting or not)
  //    carry the shared MintFX arrow visual — it retires the moment no
  //    snappea MGP lives on the lawn.
  // ------------------------------------------------------------------
  let snappeaAuraStamp = 0;
  let snappeaAuraOn = false;
  const snappeaAuraActive = () => {
    const now = Date.now();
    if (now - snappeaAuraStamp < 500) return snappeaAuraOn;
    snappeaAuraStamp = now;
    snappeaAuraOn = false;
    try {
      for (const square of Array.from(Square?.getAllLnC?.() ?? [])) {
        for (const p of square.plantInSquare ?? []) {
          if (Number(p?.ID) === SNAPPEA_MGP_ID && isAlive(p)) {
            snappeaAuraOn = true;
            return snappeaAuraOn;
          }
        }
      }
    } catch { /* keep last known state */ }
    return snappeaAuraOn;
  };
  // Native decrement mirrors — keep in exact sync with the engine code.
  // Each returns true while the plant is STILL digesting (drives the aura
  // visual); the extra decrement itself only runs under the same gate the
  // native tick uses, so the rate exactly doubles and nothing else.
  const chomperExtraTick = (plant, dt) => {
    if (!Array.isArray(plant.cds) || plant.cds.length === 0) return false;
    if (plant.inMouthAmount > 0 && !plant.attacking) {
      const a = [];
      plant.cds.forEach((c) => { (c -= dt) > 0 && a.push(c); });
      if (plant.cds.length !== a.length) plant.swallowAnimation?.();
      plant.cds = a;
    }
    return true;
  };
  const toadstoolExtraTick = (plant, dt, args) => {
    if (!Array.isArray(plant.zombiesInMouth) || plant.zombiesInMouth.length === 0) return false;
    // Native gate: third update arg > 0 and not mid-catch.
    if ((args.length < 3 || Number(args?.[2]) > 0) && !plant.catching) {
      const a = [];
      const scale = Number(plant._cdScale) || 1;
      plant.zombiesInMouth.forEach((n) => {
        (n -= dt / scale) > 0 ? a.push(n) : plant.willProduceCount++;
      });
      plant.zombiesInMouth = a;
      if (a.length <= 0) {
        plant.returnToIdle?.();
        plant.anmControl?.playAnimation?.("ChewEnd", 1);
        plant.switching = true;
      }
    }
    return true;
  };
  const snapPeaExtraTick = (plant, dt) => {
    if (!plant.chewing || !Array.isArray(plant.ZombiesChewing) ||
        plant.ZombiesChewing.length === 0) return false;
    plant.ZombiesChewing.forEach((e) => { e.CD -= dt; });
    if (!plant.shooting && !plant.diving &&
        plant.ZombiesChewing.some((e) => e.CD <= 0)) {
      plant.shooting = true;
      plant.anmControl?.playAnimation?.("ChewEnd", 1, 0.1);
    }
    return true;
  };
  const digestAuraWrap = (extraTick) => ({
    priority: 999,
    handler({ thisArg, args, callNext }) {
      const result = callNext(...args);
      try {
        // v1.6.3: the snappea MGP itself is excluded — the aura buffs the
        // OTHER swallow plants only (effect + visual), otherwise the MGP
        // double-dips its own chew.
        if (Number(thisArg?.ID) === SNAPPEA_MGP_ID) return result;
        const dt = Number(args?.[0]) || 0;
        const active = snappeaAuraActive() && isAlive(thisArg);
        // v1.6.1: the arrow visual stays on swallow plants for as long as
        // the aura is up — NOT only while digesting. The extra digest
        // decrement still only runs while actually chewing.
        if (active) syncAuraArrows(thisArg);
        else if (auraArrowVisuals.has(thisArg)) retireAuraArrows(thisArg);
        if (active && dt > 0) extraTick(thisArg, dt, args);
      } catch { /* ignore */ }
      return result;
    },
  });
  if (ChomperPlant?.prototype && ToadstoolPlant?.prototype && SnapPeaPlant?.prototype) {
    safeWrapMethod(ctx, {
      target: ChomperPlant.prototype,
      methodName: "specialPlantUpdate",
      ...digestAuraWrap(chomperExtraTick),
    });
    safeWrapMethod(ctx, {
      target: ToadstoolPlant.prototype,
      methodName: "specialPlantUpdate",
      ...digestAuraWrap(toadstoolExtraTick),
    });
    safeWrapMethod(ctx, {
      target: SnapPeaPlant.prototype,
      methodName: "specialPlantUpdate",
      ...digestAuraWrap(snapPeaExtraTick),
    });
  } else {
    logAt("warn", `snappea_mgp digest aura unavailable (classes: Chomper=${typeof ChomperPlant} Toadstool=${typeof ToadstoolPlant} SnapPea=${typeof SnapPeaPlant})`);
  }

  // ------------------------------------------------------------------
  // 5d3) snowpea_mgp (219) field aura + pure big-ice plant food:
  //    a) while at least one snowpea MGP lives on the lawn, every OTHER
  //       snow pea gains at least a 0.3 ChanceToFreeze (the family's big
  //       ice pea roll) and carries the shared MintFX arrow visual —
  //       same channel as the snappea aura above, MGP itself excluded
  //       (no double-dipping its own freeze build).
  //    b) the MGP's own plant food shoots ONLY big ice peas. Engine
  //       reality (probed): the PF barrage does NOT go through the
  //       defaultPea getter — PeaShooterPlant.onFoodLeftPeaCountDec
  //       shoots with the EXPLICIT type _objdataOwn.PeaTypePlantfood,
  //       while the normal attack picks defaultPea = ChanceToFreeze
  //       roll ? PeaFreezeType : PeaType. So instead of redefining the
  //       getter (installed fine but the barrage never asks it), we
  //       patch the instance data per frame in the wrap below:
  //       fooding -> ChanceToFreeze=1 AND PeaTypePlantfood=snowdrop_freeze
  //       (both paths pure big ice); aura -> ChanceToFreeze=max(native,0.3).
  //       Native values are snapshotted once per instance and restored.
  // ------------------------------------------------------------------
  let snowAuraStamp = 0;
  let snowAuraOn = false;
  const snowpeaAuraActive = () => {
    const now = Date.now();
    if (now - snowAuraStamp < 500) return snowAuraOn;
    snowAuraStamp = now;
    snowAuraOn = false;
    try {
      for (const square of Array.from(Square?.getAllLnC?.() ?? [])) {
        for (const p of square.plantInSquare ?? []) {
          if (Number(p?.ID) === SNOWPEA_MGP_ID && isAlive(p)) {
            snowAuraOn = true;
            return snowAuraOn;
          }
        }
      }
    } catch { /* keep last known state */ }
    return snowAuraOn;
  };
  if (SnowPeaPlant?.prototype) {
    // Hot-reload cleanup: the first cut of this feature redefined
    // defaultPea (marked __mgSnowWrapped); restore the native getter if
    // that definition is still in place so only the data patching below
    // drives the behaviour.
    try {
      const oldDesc = Object.getOwnPropertyDescriptor(SnowPeaPlant.prototype, "defaultPea");
      if (oldDesc?.get?.__mgSnowWrapped === true && typeof oldDesc.get.__mgSnowOrig === "function") {
        Object.defineProperty(SnowPeaPlant.prototype, "defaultPea", {
          get: oldDesc.get.__mgSnowOrig,
          configurable: true,
        });
      }
    } catch { /* ignore */ }
    safeWrapMethod(ctx, {
      target: SnowPeaPlant.prototype,
      methodName: "specialPeashooterUpdate",
      priority: 999,
      handler({ thisArg, args, callNext }) {
        const result = callNext(...args);
        try {
          const id = Number(thisArg?.ID);
          const od = thisArg?._objdataOwn;
          if (!od) return result;
          // Snapshot the pristine native values once per instance.
          if (od.__mgSnowNative === undefined) {
            od.__mgSnowNative = {
              chance: Number(od.ChanceToFreeze) || 0,
              pfType: od.PeaTypePlantfood,
              freezeType: od.PeaFreezeType,
            };
          }
          const nat = od.__mgSnowNative;
          if (id === SNOWPEA_MGP_ID) {
            // PF: pure big ice through BOTH pick paths; restore when done.
            const wantChance = thisArg.fooding === true ? 1 : nat.chance;
            const wantPf = thisArg.fooding === true
              ? (od.PeaFreezeType || "snowdrop_freeze")
              : nat.pfType;
            if (Number(od.ChanceToFreeze) !== wantChance) od.ChanceToFreeze = wantChance;
            if (od.PeaTypePlantfood !== wantPf) od.PeaTypePlantfood = wantPf;
            return result; // the MGP itself never carries the aura
          }
          const active = snowpeaAuraActive();
          // The aura grants the big-ice roll. ChanceToFreeze alone is not
          // enough: a normal snow pea's PeaFreezeType is the class default
          // "pea_snow" — identical to its normal pea — so the roll would
          // be invisible. Pin PeaFreezeType to the real big ice pea while
          // the aura is up, restore the native value when it drops.
          const wantChance = active ? Math.max(nat.chance, 0.3) : nat.chance;
          const wantFreezeType = active ? "snowdrop_freeze" : nat.freezeType;
          if (Number(od.ChanceToFreeze) !== wantChance) od.ChanceToFreeze = wantChance;
          if (od.PeaFreezeType !== wantFreezeType) od.PeaFreezeType = wantFreezeType;
          // Arrow visual: snow peas are much shorter than the swallow
          // plants this effect was built for — drop it ~0.7 grid cells.
          const arrowOffset = -0.7 * (Number(Square?.SquareHeight) || 0);
          if (active && isAlive(thisArg)) syncAuraArrows(thisArg, arrowOffset);
          else if (auraArrowVisuals.has(thisArg)) retireAuraArrows(thisArg);
        } catch { /* ignore */ }
        return result;
      },
    });
  } else {
    logAt("warn", "snowpea_mgp aura unavailable (SnowPeaPlant missing)");
  }

  // ------------------------------------------------------------------
  // 5e) threepeater_mgp (222):
  //    a) targeting: native detectEnemy only covers own/upper/lower
  //       lanes; widen to ALL five lanes for the MGP variant (normal
  //       threepeater and every other plant stay native).
  //    b) plant-food bullets: native fires _shoot3(3, dir,
  //       PeaTypePlantfood, true) with a single fixed pea type. For the
  //       MGP variant each PF pea is randomly one of: pea /
  //       pea_flame_yellow / pea_flame_blue / snowdrop_freeze (the big
  //       ice pea — probed live: snow-pea family's ChanceToFreeze roll
  //       fires PeaFreezeType, which base data sets to "snowdrop_freeze").
  //       The ice roll is post-processed to guarantee freeze-on-hit and
  //       immunity to torchwood ignition. PF pea count and duration are
  //       fully native again (the old 100-peas/4s override is removed,
  //       PlantfoodPeaCount no longer overridden in PlantProps.json).
  // ------------------------------------------------------------------
  const THREEPEATER_MGP_ID = 222;
  const ThreePeaterPlant = getEngineModuleExport("chunks:///_virtual/ThreePeater.ts", "ThreePeaterPlant");
  if (ThreePeaterPlant?.prototype) {
    safeWrapMethod(ctx, {
      target: ThreePeaterPlant.prototype,
      methodName: "detectEnemy",
      priority: 999,
      handler({ thisArg, args, callNext }) {
        if (Number(thisArg?.ID) !== THREEPEATER_MGP_ID) return callNext(...args);
        try {
          const lane0 = thisArg.inLane;
          if (!lane0 || !thisArg.inLnC?.node) return callNext(...args);
          // native setDetecter uses 3 * SquareHeight; 5 rows covers the
          // whole lawn vertically, anchored the same way (node side)
          const detector = Rectangle.createRectangleNodeSide(
            thisArg.inLnC.node,
            Square.SquareWidth * (9 - thisArg.inLnC.cIndex),
            5 * Square.SquareHeight,
          );
          const lanes = [];
          const seen = new Set();
          let l = lane0;
          while (l && !seen.has(l)) { seen.add(l); lanes.push(l); l = l.UpperLane; }
          l = lane0.LowerLane;
          while (l && !seen.has(l)) { seen.add(l); lanes.push(l); l = l.LowerLane; }
          for (const ln of lanes) {
            for (const z of ln.zombiePool?.() ?? []) {
              if (detector.judgeCrossRec(z.bodyRecForShooter)) return true;
            }
            for (const tb of ln.tombPool?.() ?? []) {
              if (tb.inLnC.cIndex > thisArg.inLnC.cIndex) return true;
            }
          }
          return false;
        } catch (error) {
          return callNext(...args);
        }
      },
    });
    // snowdrop_freeze is the big ice pea — probed from live data: the
    // snow-pea family's ChanceToFreeze (0.1) roll fires PeaFreezeType,
    // which the base data sets to "snowdrop_freeze". Post-processing
    // still guards the two traits regardless of base-data details: the
    // big ice pea must freeze and must never be ignited by torchwood
    // (YellowIgnited/BlueIgnited are the instance fields torchwood
    // checks at ignite time).
    const THREEPEATER_PF_TYPES = ["pea", "pea_flame_yellow", "pea_flame_blue", "snowdrop_freeze"];
    safeWrapMethod(ctx, {
      target: ThreePeaterPlant.prototype,
      methodName: "_shoot3",
      priority: 999,
      handler({ thisArg, args, callNext }) {
        // PF peas are the only _shoot3 calls with an explicit pea type
        // (arg 2) and the no-gravity flag (arg 3 === true)
        if (Number(thisArg?.ID) === THREEPEATER_MGP_ID &&
            args.length >= 4 && args[3] === true &&
            typeof args[2] === "string") {
          const shotArgs = Array.from(args);
          const type = THREEPEATER_PF_TYPES[Math.floor(Math.random() * THREEPEATER_PF_TYPES.length)];
          shotArgs[2] = type;
          const result = callNext(...shotArgs);
          if (type === "snowdrop_freeze" && result && typeof result.then === "function") {
            result.then((pea) => {
              try {
                if (!pea) return;
                pea.YellowIgnited = "";
                pea.BlueIgnited = "";
                if (!pea.freeze) pea.setFreeze?.(3);
              } catch (e) { /* ignore */ }
            });
          }
          return result;
        }
        return callNext(...args);
      },
    });
  } else {
    logAt("warn", `threepeater_mgp unavailable (ThreePeaterPlant=${typeof ThreePeaterPlant})`);
  }

  // ------------------------------------------------------------------
  // 5e2) repeater_mgp (224): PF uses the shared MGP 15-slot fan spread —
  //    handled entirely by section 1 (SCATTER_MGP_IDS + the
  //    specialPlantFood counter reset). The native per-decrement single
  //    pea and the FoodBig big-pea finale are untouched.
  // ------------------------------------------------------------------

  // ------------------------------------------------------------------
  // 5f) peacommando_mgp (232): spikeweed-style eating immunity —
  //    regular zombies walk right past it (no plant in the lane passes
  //    the eater filter), while smasher-type zombies still target it
  //    (smasherDetectable stays true). Its fly-to-attack behaviour is
  //    untouched: only the eating-detection flag changes.
  // ------------------------------------------------------------------
  const PEACOMMANDO_MGP_ID = 232;
  safeWrapMethod(ctx, {
    target: PeaCommandoPlant?.prototype,
    methodName: "specialPlantOnEnable",
    priority: 999,
    handler({ thisArg, args, callNext }) {
      const result = callNext(...args);
      try {
        if (Number(thisArg?.ID) === PEACOMMANDO_MGP_ID) {
          thisArg.eaterDetectable = false;
        }
      } catch { /* ignore */ }
      return result;
    },
  });

  // ------------------------------------------------------------------
  // 6) peapod_mgp board rules.
  //    a) Kind exclusivity: peapod_mgps may coexist with EACH OTHER
  //       (lane rule below), but never with other MGP variants. Fusing
  //       any other variant reverts every peapod_mgp on the lawn, and
  //       fusing a peapod_mgp reverts every other variant — last fused
  //       kind wins. Reverts go through the native un-evolve trio
  //       (particle + sound + transIntoAnotherPlant), which preserves
  //       peapod head count. Non-peapod variants among themselves keep
  //       the native MaxCount behaviour (oldest excess reverted).
  //    b) Lane cap (v1.5.3, official-style): at most one REGISTERED
  //       peapod_mgp fusion per lane. Enforcement runs synchronously
  //       inside the addEvolvedPlant wrap — the exact call stack and
  //       timing of the native unfuse, so 0 delay. Like the native
  //       system it operates ONLY on the evolvedPlants registry:
  //       directly planted peapod_mgps (sandbox / special levels) are
  //       never registered and therefore never reverted, which is how
  //       vanilla skips them too. No lawn scanning, no polling timer.
  // ------------------------------------------------------------------
  const PEAPOD_MGP_ID = 227;
  const particle = getEngineModuleExport("chunks:///_virtual/Particles.ts", "particle");

  // Native un-evolve: plantUnevolve particle on the plant's prjLayer +
  // un-evolve sound + transform back to base type (keeps peapod heads).
  const unevolvePlantNative = (plant, baseType) => {
    if (!plant || plant.dead || isAlive(plant) === false) return;
    const node = instantiatePooly?.(particle?.plantUnevolve?.());
    const lnc = plant?.plantInLnC ?? plant?.inLnC;
    if (node && lnc?.inLane?.prjLayer && lnc?.node) {
      node.parent = lnc.inLane.prjLayer;
      node.worldPosition = lnc.node.worldPosition.clone().add3f(0, 10, 0);
    }
    sounds?.playPlantUnevolve?.();
    plant.transIntoAnotherPlant?.(baseType);
  };

  const laneOfPlant = (plant) =>
    Number(plant?.plantInLnC?.lIndex ?? plant?.inLnC?.lIndex);

  // (a) kind exclusivity + native same-kind cap. The fusion code
  // (LnC.ts) calls the STATIC LevelPlay.addEvolvedPlant, which forwards
  // to LevelPlay.component — so we wrap the static and replicate the
  // native grouping on the component with peapod split into its own
  // kind: uncapped here (the lane rule below handles peapod limits).
  safeWrapMethod(ctx, {
    target: LevelPlay,
    methodName: "addEvolvedPlant",
    priority: 999,
    handler({ thisArg, args, callNext }) {
      const entry = args?.[0];
      const evolvedPlants = thisArg?.component?.evolvedPlants;
      if (!entry || !Array.isArray(evolvedPlants)) return callNext(...args);
      const isPeapodEntry = Number(entry?.Plant?.ID) === PEAPOD_MGP_ID;
      const sameKind = (t) =>
        t.Name && entry.Name && t.Name === entry.Name &&
        (Number(t?.Plant?.ID) === PEAPOD_MGP_ID) === isPeapodEntry;
      // Cross-kind displacement: the other kind must not coexist.
      const displaced = evolvedPlants.filter(
        (t) => t.Name && entry.Name && t.Name === entry.Name && !sameKind(t),
      );
      for (const r of displaced) {
        try {
          unevolvePlantNative(r.Plant, r.BasePlantType);
        } catch (error) {
          logAt("warn", `mgp kind displacement failed: ${error}`);
        }
      }
      let list = evolvedPlants.filter((x) => !displaced.includes(x));
      // Same-kind native cap: peapod entries are uncapped (lane rule
      // handles them); other variants use their recipe MaxCount.
      list.push(entry);
      if (!isPeapodEntry) {
        const max = entry.MaxCount > 0 ? entry.MaxCount : Infinity;
        const group = list.filter(sameKind);
        if (group.length > max) {
          const reverted = group.slice(0, group.length - max); // oldest first
          for (const r of reverted) {
            try {
              unevolvePlantNative(r.Plant, r.BasePlantType);
            } catch (error) {
              logAt("warn", `mgp evolution revert failed: ${error}`);
            }
          }
          list = list.filter((x) => !reverted.includes(x));
        }
      }
      // (b) Lane rule, registry-only and synchronous (official-style):
      // the newest peapod_mgp fusion reverts every OTHER registered
      // peapod_mgp fusion in the same lane. Directly planted ones are
      // not in the registry, so they are never touched — same as vanilla.
      if (isPeapodEntry) {
        const lane = laneOfPlant(entry.Plant);
        if (Number.isFinite(lane)) {
          const survivors = [];
          for (const t of list) {
            if (t !== entry &&
                Number(t?.Plant?.ID) === PEAPOD_MGP_ID &&
                Number.isFinite(laneOfPlant(t.Plant)) &&
                laneOfPlant(t.Plant) === lane) {
              const baseType = t.BasePlantType === "peapod" ? "peapod" : "megagatling";
              try {
                unevolvePlantNative(t.Plant, baseType);
                logAt("info", `peapod_mgp lane rule: reverted same-lane fusion (lane=${lane}, base=${baseType})`);
              } catch (error) {
                logAt("warn", `peapod_mgp lane rule failed: ${error}`);
                survivors.push(t); // keep registry entry if revert failed
              }
              continue;
            }
            survivors.push(t);
          }
          list = survivors;
        } else {
          // Fused plant has no square yet (should not happen — LnC places
          // it before calling this). Retry once shortly, registry-based.
          const retryEntry = entry;
          ctx.runtime.setTimeout(() => {
            try {
              const registry = LevelPlay?.component?.evolvedPlants;
              if (!Array.isArray(registry)) return;
              const lane2 = laneOfPlant(retryEntry.Plant);
              if (!Number.isFinite(lane2)) {
                logAt("warn", "peapod_mgp lane rule retry: lane still unavailable, skipped");
                return;
              }
              for (const t of registry) {
                if (t === retryEntry ||
                    Number(t?.Plant?.ID) !== PEAPOD_MGP_ID ||
                    laneOfPlant(t.Plant) !== lane2) continue;
                const baseType = t.BasePlantType === "peapod" ? "peapod" : "megagatling";
                unevolvePlantNative(t.Plant, baseType);
                const i = registry.indexOf(t);
                if (i !== -1) registry.splice(i, 1);
                logAt("info", `peapod_mgp lane rule (retry): reverted same-lane fusion (lane=${lane2})`);
              }
            } catch (error) {
              logAt("warn", `peapod_mgp lane rule retry failed: ${error}`);
            }
          }, 200, { label: "peapod_mgp lane retry" });
        }
      }
      thisArg.component.evolvedPlants = list;
    },
  });



  // ------------------------------------------------------------------
  // 8) MGP family support auras (v1.3.0)
  //    A MGP whose base plant can support it plays "big brother":
  //      fire 217 / minion 16      goo 218 / minion 206
  //      ice 219 / minion 28       primal 220 / minion 18
  //      split 225 / minion 61     threepeater 222 / minion 17
  //    While at least one big brother stands on the lawn every one of his
  //    base-plant minions shoots 40% faster. The engine already multiplies
  //    the attack interval by Plant._cdScale (= _cdScaleByPlant *
  //    _cdScaleFightAlone) in Peashooter.playShootAnm and in
  //    SplitPea.specialPlantUpdate, so only the solo multiplier has to be
  //    written (1 / 1.4). When the lawn holds nothing but that big brother
  //    and his minions the minions additionally deal 20% more through
  //    _dmgScale, which Peashooter._shoot applies as damage * _dmgScale.
  //    Primal is special-cased: instead of the 40% multiplier the minion's
  //    own ShootInterval / ShootIntervalAdditional are overwritten with the
  //    plain Peashooter's (1.35 + 0~0.15) and restored when he leaves.
  //    The ice family's 30% freeze roll lives in 5d3 above, which already
  //    owns the snow-pea ChanceToFreeze / PeaFreezeType snapshot.
  //    Everything is recomputed on a 200 ms tick, so plants pulled from the
  //    pool (characterOnEnable resets _cdScaleFightAlone to 1) and a big
  //    brother dying both settle by themselves.
  // ------------------------------------------------------------------
  const FAMILY_DEFS = [
    { key: "fire", master: 217, minion: 16 },
    { key: "goo", master: 218, minion: 206 },
    { key: "ice", master: 219, minion: 28 },
    { key: "primal", master: 220, minion: 18 },
    { key: "split", master: 225, minion: 61 },
    { key: "threepeater", master: 222, minion: 17 },
  ];
  // v1.7.0: these plants no longer break the "only the big brother and his
  // minions" condition — sun producers, Torchwood and the Pea Vine base.
  const SUN_PLANT_IDS = new Set([1, 24, 25, 27, 109, 132, 146, 147, 152]);
  const COMPANION_IDS = new Set([49, 14]); // Torchwood, Pea Vine
  const isCompanionPlant = (plant) => {
    try {
      const id = Number(plant?.ID);
      if (COMPANION_IDS.has(id) || SUN_PLANT_IDS.has(id)) return true;
      if (plant?.family_str === "Sun") return true;
    } catch { /* ignore */ }
    return false;
  };

  const PEASHOOTER_INTERVAL = 1.35;
  const PEASHOOTER_INTERVAL_ADD = 0.15;
  const FAMILY_SPEED_SCALE = 1 / 1.4;
  const FAMILY_DAMAGE_SCALE = 1.2;
  const PlantPool = getEngineModuleExport(
    "chunks:///_virtual/CharacterManager.ts",
    "PlantPool",
  );

  const lawnPlants = () => {
    const out = [];
    try {
      const pool = typeof PlantPool?.pool === "function" ? PlantPool.pool() : null;
      if (pool && pool.length) {
        for (const p of pool) {
          if (p && !p.dead && p.plantInLnC) out.push(p);
        }
        return out;
      }
    } catch { /* fall back to the square scan */ }
    try {
      for (const sq of Array.from(Square?.getAllLnC?.() ?? [])) {
        for (const p of sq?.plantInSquare ?? []) {
          if (p && !p.dead) out.push(p);
        }
      }
    } catch { /* ignore */ }
    return out;
  };

  // v1.3.0: after the big brother casts plant food his minions get a 5 s
  // double-rate window (stacks with the flat 40%), and every minion carries
  // a 0.02 auto plant-food roll while he is on the lawn.
  const FAMILY_HASTE_MS = 5000;
  const FAMILY_HASTE_SCALE = 0.5;
  const FAMILY_CHANCE = 0.02;
  // v1.3.1: the threepeater minion rolls 0.2 instead of the flat 0.02.
  const FAMILY_CHANCE_OVERRIDE = new Map([["threepeater", 0.2]]);
  const familyHasteUntil = new Map();
  const hasteActive = (key) => Date.now() < (familyHasteUntil.get(key) ?? 0);

  const applyFamilyBuff = (fam, plant, on, solo) => {
    const od = plant?._objdataOwn;
    if (!od) return;
    try {
      // Snapshot the plant's pristine values once per instance.
      if (od.__mgpFamNative === undefined) {
        od.__mgpFamNative = {
          interval: Number(od.ShootInterval),
          intervalAdd: Number(od.ShootIntervalAdditional),
          chance: Number(od.ChanceToPlantfood),
        };
      }
      const nat = od.__mgpFamNative;
      const haste = on && hasteActive(fam.key);
      if (fam.key === "primal") {
        // Primal ignores the flat multiplier: its own interval is swapped
        // for the plain Peashooter's, and the haste window halves that.
        const wantInterval = on ? PEASHOOTER_INTERVAL : nat.interval;
        const wantAdd = on ? PEASHOOTER_INTERVAL_ADD : nat.intervalAdd;
        if (Number.isFinite(wantInterval) && Number(od.ShootInterval) !== wantInterval) {
          od.ShootInterval = wantInterval;
        }
        if (Number.isFinite(wantAdd) && Number(od.ShootIntervalAdditional) !== wantAdd) {
          od.ShootIntervalAdditional = wantAdd;
        }
        const wantCd = haste ? FAMILY_HASTE_SCALE : 1;
        if (Number(plant._cdScaleFightAlone) !== wantCd) plant._cdScaleFightAlone = wantCd;
      } else {
        let want = 1;
        if (on) want = haste ? FAMILY_SPEED_SCALE * FAMILY_HASTE_SCALE : FAMILY_SPEED_SCALE;
        if (Number(plant._cdScaleFightAlone) !== want) plant._cdScaleFightAlone = want;
      }
      if (Number.isFinite(nat.chance)) {
        const floor = FAMILY_CHANCE_OVERRIDE.get(fam.key) ?? FAMILY_CHANCE;
        const wantChance = on ? Math.max(nat.chance, floor) : nat.chance;
        if (Number(od.ChanceToPlantfood) !== wantChance) od.ChanceToPlantfood = wantChance;
      }
      const wantDamage = solo ? FAMILY_DAMAGE_SCALE : 1;
      if (Number(plant._dmgScale) !== wantDamage) plant._dmgScale = wantDamage;
    } catch { /* ignore */ }
  };

  const familyState = new Map();
  const familyAuraTick = () => {
    const plants = lawnPlants();
    if (!plants.length) {
      for (const fam of FAMILY_DEFS) familyState.set(fam.key, { on: false, solo: false });
      return;
    }
    let total = 0;
    for (const p of plants) if (!isCompanionPlant(p)) total++;
    const byId = new Map();
    for (const p of plants) {
      const id = Number(p?.ID);
      const list = byId.get(id);
      if (list) list.push(p);
      else byId.set(id, [p]);
    }
    for (const fam of FAMILY_DEFS) {
      const masters = byId.get(fam.master) ?? [];
      const minions = byId.get(fam.minion) ?? [];
      const on = masters.length > 0;
      const solo = on && total === masters.length + minions.length;
      familyState.set(fam.key, { on, solo });
      if (!minions.length) continue;
      for (const minion of minions) applyFamilyBuff(fam, minion, on, solo);
    }
  };
  const familyAuraTimer = ctx.runtime.setInterval(familyAuraTick, 200, {
    label: "mgp family auras",
  });

  // 8a) the big brother's plant food hands his minions a 5 s double-rate
  //     window. Plant.food() is the shared entry every plant food path goes
  //     through (middle-click hand, PF glove, auto ChanceToPlantfood), and it
  //     returns true only when the cast actually started, so the window is
  //     armed on a real cast and simply refreshed by a second one.
  const MASTER_FAMILY = new Map(FAMILY_DEFS.map((fam) => [fam.master, fam.key]));
  if (Plant?.prototype && typeof Plant.prototype.food === "function") {
    safeWrapMethod(ctx, {
      target: Plant.prototype,
      methodName: "food",
      priority: 1004,
      handler({ thisArg, args, callNext }) {
        const result = callNext(...args);
        try {
          const key = MASTER_FAMILY.get(Number(thisArg?.ID));
          if (key && result === true) {
            familyHasteUntil.set(key, Date.now() + FAMILY_HASTE_MS);
            familyAuraTick();
            logAt("info", `family haste: ${key} minions get 2x attack speed for 5s`);
          }
        } catch { /* ignore */ }
        return result;
      },
    });
  }

  // 8b) threepeater minions fire twice per lane while the threepeater MGP
  //     is on the lawn (Repeater-style double shot). ThreePeater's normal
  //     attack is animation-event driven — "shootU" -> _shoot3(0),
  //     "shootM" -> _shoot3(1), "shootD" -> _shoot3(2), one pea per lane —
  //     while plant food uses lane codes 3/4. So the gate is the lane code
  //     plus the fooding flag, and the echo call is flagged so this wrap
  //     never schedules a third volley.
  const THREE_MINION_ID = 17;
  const THREE_MASTER_ID = 222;
  const hasAlivePlant = (id) => lawnPlants().some((p) => Number(p?.ID) === id);
  if (ThreePeaterPlant?.prototype && typeof ThreePeaterPlant.prototype._shoot3 === "function") {
    safeWrapMethod(ctx, {
      target: ThreePeaterPlant.prototype,
      methodName: "_shoot3",
      priority: 1001,
      handler({ thisArg, args, callNext }) {
        const result = callNext(...args);
        try {
          if (Number(thisArg?.ID) !== THREE_MINION_ID) return result;
          if (thisArg.__mgpTripleEcho) return result;
          if (thisArg.fooding === true) return result;
          const lane = args?.[0];
          if (!(lane === 0 || lane === 1 || lane === 2)) return result;
          if (!hasAlivePlant(THREE_MASTER_ID)) return result;
          const echo = () => {
            try {
              thisArg.__mgpTripleEcho = true;
              thisArg._shoot3(...args);
            } catch { /* ignore */ } finally {
              thisArg.__mgpTripleEcho = false;
            }
          };
          if (typeof thisArg.scheduleOnce === "function") thisArg.scheduleOnce(echo, 0.09);
          else echo();
        } catch { /* ignore */ }
        return result;
      },
    });
  }

  // ------------------------------------------------------------------
  // 9) big brother <-> minion swap (v1.1.0)
  //    Left-click a big brother, then one of his own minions, and the two
  //    trade squares. The engine's own relocation path is used:
  //    Plant.leapTo() moves the node and re-files the plant in the target
  //    square's plantInSquare list, and Character.judgeInLnC() then
  //    re-derives lane/column from the new world position, firing
  //    onLaneChange/onSquareChange — which is what re-registers the plant
  //    in the new lane's lists and re-anchors its shooting detector.
  //    Without that second step a swapped plant would keep shooting at the
  //    lane it came from. A second click on anything that is not one of
  //    his minions just clears the selection.
  // ------------------------------------------------------------------
  // v1.4.2: swap also covers three families that have no support aura.
  const SWAP_ONLY_FAMILIES = [
    { master: 226, minion: 210 }, // slingpea_mgp -> slingpea
    { master: 221, minion: 66 },  // electric_mgp -> electricpeashooter
    { master: 223, minion: 195 }, // shadow_mgp   -> shadowpeashooter
  ];
  const SWAP_FAMILIES = FAMILY_DEFS
    .map((f) => ({ master: f.master, minion: f.minion }))
    .concat(SWAP_ONLY_FAMILIES);
  const swapFamilyOf = (id, role) =>
    SWAP_FAMILIES.find((f) => f[role] === Number(id)) ?? null;
  let swapSelected = null;

  const plantsOnSquare = (square) => {
    try {
      const list = square?.getAllPlants?.(false) ?? square?.plantInSquare ?? [];
      return Array.from(list ?? []).filter((p) => p && !p.dead && Number.isFinite(Number(p.ID)));
    } catch {
      return [];
    }
  };

  const movePlantToSquare = (plant, square) => {
    if (!plant || !square || plant.dead || plant.leapTween) return false;
    try {
      plant.leapTo(square, 0, 0, false, false);
      // Re-derive lane/square from the position leapTo just wrote.
      plant.judgeInLnC?.();
      const lane = square.inLane;
      if (lane && plant.inLane !== lane) {
        const prev = plant.inLane;
        try { prev?.deletePlant?.(plant); } catch { /* ignore */ }
        try { lane.addPlant?.(plant); } catch { /* ignore */ }
        plant.inLane = lane;
        try { plant.characterOnLaneChange?.(prev, lane); } catch { /* ignore */ }
      }
      return true;
    } catch (error) {
      logAt("warn", `swap move failed: ${error}`);
      return false;
    }
  };

  const swapPlants = (a, b) => {
    if (!a || !b || a === b || a.dead || b.dead || a.fooding || b.fooding) return false;
    if (a.leapTween || b.leapTween) return false;
    const squareA = a.plantInLnC;
    const squareB = b.plantInLnC;
    if (!squareA || !squareB || squareA === squareB) return false;
    if (!movePlantToSquare(a, squareB)) return false;
    if (!movePlantToSquare(b, squareA)) {
      // Put the first one back so a failed swap never strands a plant.
      movePlantToSquare(a, squareA);
      return false;
    }
    logAt("info", `swap: ${a.ID} <-> ${b.ID}`);
    return true;
  };

  if (typeof LnC?.prototype?.plantMouseReact === "function") {
    safeWrapMethod(ctx, {
      target: LnC.prototype,
      methodName: "plantMouseReact",
      priority: 1001,
      handler({ thisArg, args, callNext }) {
        try {
          const LEFT = cc.EventMouse?.BUTTON_LEFT ?? 0;
          if (args?.[0]?.getButton?.() !== LEFT) return callNext(...args);
          if (swapSelected && (swapSelected.dead || !swapSelected.plantInLnC)) swapSelected = null;

          const candidates = plantsOnSquare(thisArg);
          if (!candidates.length) {
            if (swapSelected) swapSelected = null;
            return callNext(...args);
          }

          if (swapSelected) {
            const fam = swapFamilyOf(swapSelected.ID, "master");
            const partner = fam
              ? candidates.find((p) => Number(p.ID) === fam.minion)
              : null;
            if (partner) {
              const brother = swapSelected;
              swapSelected = null;
              if (swapPlants(brother, partner)) return true;
              return callNext(...args);
            }
            const other = candidates.find((p) => swapFamilyOf(p.ID, "master"));
            if (other) {
              swapSelected = other;
              return true;
            }
            swapSelected = null;
            return callNext(...args);
          }

          const brother = candidates.find((p) => swapFamilyOf(p.ID, "master"));
          if (brother) {
            swapSelected = brother;
            return true;
          }
        } catch (error) {
          logAt("warn", `swap click failed: ${error}`);
        }
        return callNext(...args);
      },
    });
  }

  // ------------------------------------------------------------------
  // 10) fire / primal / split minion projectile traits (v1.2.0)
  //     All three ride the same interception point: the zombie asks the
  //     projectile "do you pop on touching me?" (Zombie.commonShotPopOnTouch)
  //     and only on `true` does commonShot deal damage and pop itself. So a
  //     marked pea answers `false` and applies its own damage, which lets it
  //     keep flying:
  //       · fire   — 30% of the fire minion's normal peas are fired as
  //                  pea_flame_blue, every pea splashes 0.5 grid and
  //                  pierces 1-2 small/medium zombies (large stops it), and
  //                  every 5th shot is a fireball (2.5x damage, 1-grid
  //                  splash, pierces until a large zombie). The solo bonus
  //                  adds +1 pierce; during the haste window all peas are
  //                  blue. All numbers live in FIRE_BALANCE below.
  //       · primal — pea toughness: 40 (60 while the solo damage buff is
  //                  up). A hit costs the zombie's size (mini 0 / medium 20
  //                  / large 50); at 0 the pea pops. One damage roll per
  //                  zombie, no double hits.
  //       · split  — the back head fires whenever the front head does
  //                  (detectEnemySplit is forced to Left && Right) and its
  //                  pea bounces back to the right at the left edge.
  // ------------------------------------------------------------------
  // Split pea bounce tuning: the back pea, after bouncing off the left edge,
  // hits harder and keeps piercing for a while.
  const SPLIT_BALANCE = {
    bounceDamageMult: 1.5,
    bouncePierce: 2,
  };

  const FIRE_MINION_ID = 16;
  const PRIMAL_MINION_ID = 18;
  const SPLIT_MINION_ID = 61;
  // v1.9.0: while the ice MGP (219) is on the lawn, frozen zombies take
  // extra damage from everything.
  const ICE_MGP_ID = 219;
  const ICE_BALANCE = { frozenDamageMult: 1.25 };
  // ---- fire balance table (tune here, everything else follows) --------
  const FIRE_BALANCE = {
    shotCounterMod: 5,        // every Nth normal shot becomes a fireball
    fireballDamageMult: 2.5,  // fireball damage multiplier
    fireballPierce: 999,      // fireball keeps flying until a large zombie
    fireballSplashRadius: 1.0,// fireball splash radius, in grid cells
    fireballSplashRatio: 0.6, // fireball splash damage ratio
    fireballScale: 1.7,       // visual size of the fireball pea
    normalSplashRadius: 0.5,  // normal pea splash radius
    normalSplashRatio: 0.45,  // normal pea splash ratio
    soloPierceBonus: 1,       // extra pierce while the solo +20% buff is up
    blueChance: 0.3,          // blue flame roll on a normal shot
    hasteBlueChance: 1,       // blue flame roll during the 5s haste window
  };
  const ZombieCls =
    engine.getClassByName?.("Zombie") ??
    getEngineModuleExport("chunks:///_virtual/Zombie.ts", "Zombie");
  const SplitPeaCls =
    SplitPeaPlant ??
    getEngineModuleExport("chunks:///_virtual/SplitPea.ts", "SplitPeaPlant");

  const familyBuff = (key) => familyState.get(key) ?? { on: false, solo: false };

  const zombieSizeClass = (zombie) => {
    try {
      const sort = Number(zombie?.ZombieSort);
      if (zombie?.isGargantuar || zombie?.isBoss || sort === 1 || sort === 2) return "large";
      const type = String(zombie?.Zombie_Type ?? "");
      if (/imp|chicken|weasel/i.test(type)) return "mini";
    } catch { /* ignore */ }
    return "medium";
  };

  const applyPeaDamage = (pea, zombie) => {
    try { pea.beforeZombieHit?.(zombie); } catch { /* ignore */ }
    try { pea.dealDamageToZombie?.(zombie); } catch { /* ignore */ }
    try { pea.onZombieHit?.(zombie); } catch { /* ignore */ }
  };

  // Fire splash: every pea that lands (pierce hit, stop hit or fireball) also
  // burns the zombies around the impact point in the same lane. Targets are
  // added to the pea's hit set so a single pea never damages one zombie twice.
  const fireSplash = (pea, zombie, state) => {
    try {
      const isFireball = state?.fireball === true;
      const radius = Number.isFinite(Number(state?.radius))
        ? Number(state.radius)
        : (isFireball ? FIRE_BALANCE.fireballSplashRadius : FIRE_BALANCE.normalSplashRadius);
      const ratio = Number.isFinite(Number(state?.ratio))
        ? Number(state.ratio)
        : (isFireball ? FIRE_BALANCE.fireballSplashRatio : FIRE_BALANCE.normalSplashRatio);
      const baseDamage = Number(pea?.damage);
      if (!Number.isFinite(baseDamage) || baseDamage <= 0) return;
      if (typeof ZombieDamageDetails !== "function") return;
      const lane = zombie?.inLane ?? zombie?.inLnC?.inLane;
      const pool = lane?.zombiePool?.() ?? [];
      if (!pool.length) return;
      const zx = Number(zombie?._worldPositionX ?? zombie?.node?.worldPosition?.x);
      if (!Number.isFinite(zx)) return;
      const reach = (Number(Square?.SquareWidth) || 80) * radius;
      for (const other of pool) {
        if (!other || other === zombie || other.dead) continue;
        if (state.hit.has(other)) continue;
        const ox = Number(other._worldPositionX ?? other.node?.worldPosition?.x);
        if (!Number.isFinite(ox) || Math.abs(ox - zx) > reach) continue;
        state.hit.add(other);
        try {
          other.dealDamage(new ZombieDamageDetails(baseDamage * ratio));
        } catch { /* ignore */ }
      }
    } catch { /* ignore */ }
  };

  if (PeashooterPlant?.prototype) {
    safeWrapMethod(ctx, {
      target: PeashooterPlant.prototype,
      methodName: "_shoot",
      priority: 1004,
      handler({ thisArg, args, callNext }) {
        const id = Number(thisArg?.ID);
        const isMinion = id === FIRE_MINION_ID || id === PRIMAL_MINION_ID;
        const normalShot = thisArg?.fooding !== true;
        let shotArgs = args;
        let isFireball = false;
        try {
          if (id === FIRE_MINION_ID && normalShot && familyBuff("fire").on) {
            const shots = (Number(thisArg.__mgpFireShots) || 0) + 1;
            thisArg.__mgpFireShots = shots;
            isFireball = FIRE_BALANCE.shotCounterMod > 0 && shots % FIRE_BALANCE.shotCounterMod === 0;
            const blueChance = hasteActive("fire")
              ? FIRE_BALANCE.hasteBlueChance
              : FIRE_BALANCE.blueChance;
            if (isFireball || blueChance >= 1 || Math.random() < blueChance) {
              shotArgs = Array.from(args);
              while (shotArgs.length < 3) shotArgs.push(undefined);
              shotArgs[2] = "pea_flame_blue";
            }
          }
        } catch { shotArgs = args; isFireball = false; }
        const result = callNext(...shotArgs);
        try {
          if (isMinion && normalShot && result && typeof result.then === "function") {
            result.then((pea) => {
              if (!pea) return;
              if (id === FIRE_MINION_ID && familyBuff("fire").on) {
                const solo = familyBuff("fire").solo;
                const baseLeft = 1 + (Math.random() < 0.5 ? 0 : 1) +
                  (solo ? FIRE_BALANCE.soloPierceBonus : 0);
                pea.__mgpPierce = {
                  left: isFireball ? FIRE_BALANCE.fireballPierce : baseLeft,
                  hit: new Set(),
                  fireball: isFireball,
                  splash: true,
                };
                if (isFireball) {
                  try {
                    const dmg = Number(pea.damage);
                    if (Number.isFinite(dmg) && typeof pea.setDamage === "function") {
                      pea.setDamage(dmg * FIRE_BALANCE.fireballDamageMult);
                    }
                    pea.scale = FIRE_BALANCE.fireballScale;
                  } catch { /* ignore */ }
                }
              } else if (id === PRIMAL_MINION_ID && familyBuff("primal").on) {
                pea.__mgpTough = { left: familyBuff("primal").solo ? 60 : 40, hit: new Set() };
              }
            }).catch(() => {});
          }
        } catch { /* ignore */ }
        return result;
      },
    });
  }

  const bouncePeas = new Set();
  const splitBounceTimer = ctx.runtime.setInterval(() => {
    if (!bouncePeas.size) return;
    for (const pea of Array.from(bouncePeas)) {
      try {
        if (!pea || pea.dead) { bouncePeas.delete(pea); continue; }
        const lane = Number(pea.inLane?.LaneIndex ?? pea.lIndex);
        if (!Number.isInteger(lane) || lane < 0) continue;
        const square = Square?.getLnC?.(lane, 0);
        const baseX = Number(square?.node?.worldPosition?.x);
        const x = Number(pea.worldPositionX ?? pea._worldPositionX);
        if (!Number.isFinite(baseX) || !Number.isFinite(x)) continue;
        const half = (Number(Square?.SquareWidth) || 80) * 0.5;
        if (x > baseX - half) continue;
        const vy = Number(pea.linearVelocity?.y) || 0;
        const speed = Math.abs(Number(pea.linearVelocity?.x)) || 8;
        pea.linearVelocity = new Vec2(speed, vy);
        pea.bodyLinearVelocity = 0;
        // v1.7.0: the bounced pea hits harder and pierces on the way back.
        try {
          const dmg = Number(pea.damage);
          if (Number.isFinite(dmg) && typeof pea.setDamage === "function") {
            pea.setDamage(dmg * SPLIT_BALANCE.bounceDamageMult);
          }
          pea.__mgpPierce = { left: SPLIT_BALANCE.bouncePierce, hit: new Set(), splash: false };
        } catch { /* ignore */ }
        bouncePeas.delete(pea);
        logAt("info", "splitpea_mgp back pea bounced at the left edge");
      } catch {
        bouncePeas.delete(pea);
      }
    }
  }, 33, { label: "mgp split pea bounce" });

  if (SplitPeaCls?.prototype) {
    safeWrapMethod(ctx, {
      target: SplitPeaCls.prototype,
      methodName: "detectEnemySplit",
      priority: 1004,
      handler({ thisArg, args, callNext }) {
        const result = callNext(...args);
        try {
          if (Number(thisArg?.ID) !== SPLIT_MINION_ID) return result;
          if (!familyBuff("split").on) return result;
          if (result && (result.Left || result.Right)) return { Left: true, Right: true };
        } catch { /* ignore */ }
        return result;
      },
    });
    safeWrapMethod(ctx, {
      target: SplitPeaCls.prototype,
      methodName: "_shootBack",
      priority: 1004,
      handler({ thisArg, args, callNext }) {
        const result = callNext(...args);
        try {
          if (Number(thisArg?.ID) === SPLIT_MINION_ID && familyBuff("split").on &&
              result && typeof result.then === "function") {
            result.then((pea) => {
              if (pea && !pea.dead) bouncePeas.add(pea);
            }).catch(() => {});
          }
        } catch { /* ignore */ }
        return result;
      },
    });
  }

  if (ZombieCls?.prototype) {
    safeWrapMethod(ctx, {
      target: ZombieCls.prototype,
      methodName: "commonShotPopOnTouch",
      priority: 1004,
      handler({ thisArg, args, callNext }) {
        const pea = args?.[0];
        const pierce = pea?.__mgpPierce;
        const tough = pea?.__mgpTough;
        if (!pierce && !tough) return callNext(...args);
        try {
          const hitSet = pierce ? pierce.hit : tough.hit;
          if (hitSet.has(thisArg)) return false; // one damage roll per zombie
          const size = zombieSizeClass(thisArg);
          if (pierce) {
            if (size === "large" || pierce.left <= 0) {
              if (pierce.splash) fireSplash(pea, thisArg, pierce); // splash on the stop hit
              pea.__mgpPierce = null;
              return callNext(...args); // normal hit, then the pea pops
            }
            hitSet.add(thisArg);
            applyPeaDamage(pea, thisArg);
            if (pierce.splash) fireSplash(pea, thisArg, pierce);
            pierce.left -= 1;
            return false; // keep flying
          }
          const cost = size === "mini" ? 0 : size === "medium" ? 20 : 50;
          hitSet.add(thisArg);
          applyPeaDamage(pea, thisArg);
          tough.left -= cost;
          if (tough.left <= 0) {
            pea.__mgpTough = null;
            try { pea.pop?.(); } catch { /* ignore */ }
          }
          return false;
        } catch {
          return callNext(...args);
        }
      },
    });
  }

  // ---------------------------------------------------- 冻结易伤
  if (ZombieCls?.prototype && typeof ZombieCls.prototype.dealDamage === "function") {
    safeWrapMethod(ctx, {
      target: ZombieCls.prototype,
      methodName: "dealDamage",
      priority: 1006,
      handler({ thisArg, args, callNext }) {
        try {
          const details = args?.[0];
          if (details && details.__mgpFrozenScaled !== true &&
              typeof details.setDamage === "function" &&
              typeof details.damage === "number" &&
              Number(thisArg?.freeze) > 0 &&
              hasAlivePlant(ICE_MGP_ID)) {
            details.__mgpFrozenScaled = true;
            details.setDamage(details.damage * ICE_BALANCE.frozenDamageMult);
          }
        } catch { /* ignore */ }
        return callNext(...args);
      },
    });
  }

  ctx.runtime.onDispose(() => {
    for (const state of Array.from(activeCamoPlantfoodBursts)) {
      try { stopHologramShotTimer(state); } catch { /* ignore */ }
      try { restoreCamoHologramSquad(state); } catch { /* ignore */ }
    }
    activeCamoPlantfoodBursts.clear();
    try { familyAuraTimer?.(); } catch { /* ignore */ }
    try { splitBounceTimer?.(); } catch { /* ignore */ }
  });

  logAt("info", `MGP skills pack active: PF fan spread, seashooter_mgp link, gatling_mgp holograms, shadow mgp tweaks, goopeashooter_mgp armor-shred goo balls, peapod_mgp fusion-trigger lane rule, skyshooter_mgp click-relocate, family auras, swap, goo PF link, fire pierce/blue flame, split bounce, primal toughness [打出凝聚力！真正的大哥 v${PACK_VERSION}]`);
}
