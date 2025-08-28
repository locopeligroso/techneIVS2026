export const sourceList = {
  paintedConcrete: {
    diffuseMap: {
      path: './textures/painted_concrete_diff_1k.webp',
      type: 'webp',
    },
    roughnessMap: {
      path: './textures/painted_concrete_rough_1k.webp',
      type: 'webp',
    },
    normalMap: {
      path: './textures/painted_concrete_nor_gl_1k.webp',
      type: 'webp',
    },
    roughness: 1,
    metalness: 0,
  },

  basementConcrete: {
    diffuseMap: {
      path: './textures/painted_plaster_wall_diff_1k.webp',
      type: 'webp',
    },

    normalMap: {
      path: './textures/painted_plaster_wall_nor_gl_1k.webp',
      type: 'webp',
    },
  },

  frostedGlass: {
    roughness: 0.2,
    transmission: 0.9,
    ior: 1.33,
    thickness: 0.01,
    attenuationColor: '#ff0000',
    attenuationDistance: 0.4,
    envMapIntensity: 1.0,
  },

  Plant01: {
    diffuseMap: {
      path: './textures/plant_baseColor.webp',
      type: 'webp',
    },
    normalMap: {
      path: './textures/plant_normal.webp',
      type: 'webp',
    },
  },

  Leaf: {
    diffuseMap: {
      path: './textures/Leaf2_baseColor.webp',
      type: 'webp',
    },
    normalMap: {
      path: './textures/Leaf2_normal.webp',
      type: 'webp',
    },
    alphaMap: {
      path: './textures/Leaf2_alpha.webp',
      type: 'webp',
    },
  },

  Plant02: {
    diffuseMap: {
      path: './textures/lambert1_diffuse.webp',
      type: 'webp',
    },
    alphaMap: { path: './textures/lambert1_alpha.webp', type: 'webp' },
  },

  Plant03: {
    diffuseMap: {
      path: './textures/Leaf_diffuse.webp',
      type: 'webp',
    },
    alphaMap: {
      path: './textures/Leaf2_alpha.webp',
      type: 'webp',
    },
  },

  Pianta04Red: {
    diffuseMap: {
      path: './textures/Croton_Leaves_Red_baseColor.webp',
      type: 'webp',
    },
    alphaMap: {
      path: './textures/Croton_Leaves_alpha.webp',
      type: 'webp',
    },
  },

  Pianta04Green: {
    diffuseMap: {
      path: './textures/Croton_Leaves_Green_baseColor.webp',
      type: 'webp',
    },
    alphaMap: {
      path: './textures/Croton_Leaves_alpha.webp',
      type: 'webp',
    },
  },

  Pianta04: {
    diffuseMap: {
      path: './textures/Croton_Leaves_baseColor.webp',
      type: 'webp',
    },
    alphaMap: {
      path: './textures/Croton_Leaves_alpha.webp',
      type: 'webp',
    },
  },

  person01: {
    diffuseMap: {
      path: './textures/woman01.jpg',
      type: 'jpg',
    },
  },

  cabinet01: {
    diffuseMap: {
      path: './textures/cabinet01Diffuse.png',
      type: 'png',
    },
  },

  cabinet02: {
    diffuseMap: {
      path: './textures/cabinet02Diffuse.png',
      type: 'png',
    },
  },

  bar01: {
    diffuseMap: {
      path: './textures/bar01Diffuse.png',
      type: 'png',
    },
  },

  bar02: {
    diffuseMap: {
      path: './textures/bar02Diffuse.png',
      type: 'png',
    },
  },

  // MODELLI
  elements: {
    path: './models/elements.gltf',
    type: 'gltf',
  },

  pianta01: {
    path: './models/pianta01.gltf',
    type: 'gltf',
  },
  pianta02: {
    path: './models/pianta02.gltf',
    type: 'gltf',
  },
  pianta03: {
    path: './models/pianta03.gltf',
    type: 'gltf',
  },
  pianta04: {
    path: './models/pianta04.gltf',
    type: 'gltf',
  },

  tavolo: {
    path: './models/Tavolo.gltf',
    type: 'gltf',
  },

  people: {
    path: './models/People.gltf',
    type: 'gltf',
  },
}
