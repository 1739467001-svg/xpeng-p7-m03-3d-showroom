// 车型定义：几何映射（节点名正则）+ 配色 + 屏幕/传感器/底盘/视角锚点。
// 坐标约定：+X 车头，+Y 向上，+Z 车身右侧；单位米。3D 模型均来自小鹏官方商城配置器。

export const MODELS = {
  p7n: {
    id: 'p7n',
    name: '小鹏 P7',
    tagline: '未来 AI 豪华轿跑',
    body: 'assets/models/p7n/E29_body_1105.glb',
    hdr: 'assets/hdr/P7N_0919_T_ClearSky_3.hdr', // 官网配置器同款环境光
    bboxNodes: /E29_S_Body_Hull\d*$/,
    frontHint: /E29_D_Body_Hood$/,
    axleFrom: { front: /E29_D_Calliper_FL$/, rear: /E29_S_Calliper_BL$/ },
    track: { front: 1.682, rear: 1.682 },
    wheels: { url: 'assets/models/p7n_wheels/Wheel_total_0922.glb', variant: 'E29_Wheel122', rearWidthScale: 275 / 245 },
    hide: [/E29_D_Calliper_.._Black$/],
    interiorNodes: [/E29_S_Seat$/, /E29_S_IP_L$/, /E29_S_Roof$/],
    materials: {
      paint: /Mat_E29_Body/,
      glass: /Mat_E29_Glass/,
      glassVariants: [
        { match: /WindShield/, opacity: 0.2, reflect: 0.7 },
        { match: /Glass_Roof/, opacity: 0.8, reflect: 0.22 },
        { match: /BackLens/, opacity: 0.16, reflect: 0.6 },
        { match: /LiftGate/, opacity: 0.34, reflect: 0.5 },
        { match: /.*/, opacity: 0.42, reflect: 0.85 },
      ],
      lights: {
        head: { match: /^白灯$/, color: 0xf2f6ff, on: 3.2, off: 0 },
        tail: { match: /^红灯$/, color: 0xff1418, on: 2.6, off: 0 },
        blue: { match: /^蓝灯/, color: 0x2f8dff, on: 2.4, off: 0 },
        lamp: { match: /Mat_E29_Lamps/, color: 0xffffff, on: 1.5, off: 0.12 },
      },
      interior: { seat: /Mat_E29_Seat/, trim: /Mat_E29_Door/, ip: /Mat_E29_IP/ },
    },
    paint: { metalness: 0.62, roughness: 0.34 },
    colors: [
      { id: 'xinyue', name: '新月银', hex: '#c9ccd1' },
      { id: 'xinyue_matte', name: '哑光新月银', hex: '#aaafb9', matte: true }, // 官方色卡取色
      { id: 'xingmu', name: '星暮紫', hex: '#b79bb0' },
      { id: 'xinghan', name: '星瀚绿', hex: '#0b5a5c' },
      { id: 'lvdon', name: '律动黄', hex: '#cfd92a' },
      { id: 'weixing', name: '微星灰', hex: '#8f93a3' },
      { id: 'xingyun', name: '星云白', hex: '#eef0f2' },
      { id: 'chenxi', name: '晨曦粉', hex: '#e3b3bd' },
      { id: 'mujin', name: '暮金灰', hex: '#77797c' },
      { id: 'xingyao', name: '星曜红', hex: '#a5121c' },
      { id: 'anye', name: '暗夜黑', hex: '#0c0d10' },
    ],
    defaultColor: 'xinghan',
    interiorThemes: {
      shenkong: { name: '深空灰', seat: '#3a3d44', trim: '#3a3d44', ip: '#3a3d44' },
      qiyu: { name: '气宇灰', seat: '#c2c5ca', trim: '#c2c5ca', ip: '#c2c5ca', normalize: true },
      xingqiu: { name: '星球紫', seat: '#6a5a86', trim: '#6a5a86', ip: '#6a5a86', normalize: true },
      yinli: { name: '引力红', seat: '#8e2a2e', trim: '#8e2a2e', ip: '#8e2a2e', normalize: true },
      chengyao: { name: '橙耀灰', seat: '#b5652c', trim: '#b5652c', ip: '#b5652c', normalize: true },
      yunjing: { name: '云境灰', seat: '#9f9995', trim: '#9f9995', ip: '#9f9995', normalize: true }, // 官方色卡取色
      rongyan: { name: '熔岩灰', seat: '#564c51', trim: '#564c51', ip: '#564c51' }, // 官方色卡取色
    },
    defaultInterior: 'shenkong',
    // 由连通域自动定位的部件（中控屏 / 方向盘 / 后排屏）
    compAnchors: {
      centerScreen: { node: /E29_S_IP_L$/, pick: { size: [0.078, 0.206, 0.361], center: [0.565, 0.904, 0.013] }, hint: [-1, 0, 0] },
      steeringWheel: { node: /E29_S_IP_L$/, pick: { size: [0.174, 0.278, 0.363], center: [0.435, 0.868, -0.385] }, hint: [-1, 0, 0] },
    },
    // 后排娱乐屏与仪表台连成一体，按 UV 区域定位
    uvAnchors: {
      rearScreen: { node: /E29_S_IP_L$/, rect: { u0: 0.48, v0: 0.0, u1: 0.62, v1: 0.1 }, hint: [-1, 0, 0] },
    },
    screens: [
      { id: 'center', type: 'center', anchor: 'centerScreen' },
      { id: 'rear', type: 'rear', anchor: 'rearScreen' },
      { id: 'cluster', type: 'cluster', ray: { from: [-0.12, 1.07, -0.387], to: [0.8, 0.93, -0.385], against: /E29_S_IP_L$/ }, w: 0.2, h: 0.075, lift: 0.012 },
      { id: 'hud', type: 'hud', ray: { from: [-0.12, 1.07, -0.387], to: [0.95, 0.96, -0.385] }, w: 0.5, h: 0.2, lift: 0.03 },
    ],
    // 健康管家传感器锚点（概念演示）
    health: {
      dms: [0.62, 0.99, -0.385],
      driverHead: [-0.1, 1.08, -0.387],
      chest: [-0.08, 0.82, -0.387],
      mirror: [0.353, 1.2, 0],
      wheelAnchor: 'steeringWheel',
      wheelRadius: 0.1815,
      seats: [
        { meshes: /E29_S_Seat$/, cushion: { origin: [-0.35, 0.5, -0.55], du: [0.5, 0, 0], dv: [0, 0, 0.32] }, back: { origin: [-0.38, 0.56, -0.55], du: [-0.17, 0.44, 0], dv: [0, 0, 0.32] } },
        { meshes: /E29_S_Seat$/, cushion: { origin: [-0.35, 0.5, 0.23], du: [0.5, 0, 0], dv: [0, 0, 0.32] }, back: { origin: [-0.38, 0.56, 0.23], du: [-0.17, 0.44, 0], dv: [0, 0, 0.32] } },
      ],
      mics: [[-0.1, 1.36, -0.387], [-0.1, 1.36, 0.387], [-1.0, 1.33, -0.387], [-1.0, 1.33, 0.387]],
      seatRearX: -1.0,
    },
    // 座舱气流锚点（示意）：前排出风口 / 二排出风口 / 回风口 / 滤芯 / PM2.5 传感器
    air: {
      dashX: 0.6, dashY: 0.9, floorY: 0.3, roofY: 1.33, xRear: -1.55, halfWidth: 0.8,
      rearVent: [-0.2, 0.55, 0],
      ret: [0.72, 0.5, 0.35], filter: [0.95, 0.75, 0.3], pm: [0.62, 0.93, 0.3],
      aqs: true, fragrance: true,
    },
    // 座舱范围 [x0, y0, z0, x1, y1, z1]：车内滚轮平移的边界
    cabinBounds: [-1.6, 0.5, -0.8, 0.75, 1.25, 0.8],
    chassis: { drive: 'RWD', air: true, clearance: 0.13, battery: { label: '800V 5C 电池包 · 74.9 kWh', rows: 2, cols: 8 } },
    cabin: {
      driver: { eye: [-0.12, 1.07, -0.387], look: [0.6, 0.86, -0.1] },
      passenger: { eye: [-0.12, 1.07, 0.387], look: [0.55, 0.86, 0.0] },
      rear: { eye: [-0.95, 1.05, 0], look: [0.5, 0.8, 0] },
    },
    hinges: {
      doorFL: {
        nodes: [
          /E29_D_Body_Door_FL$/,
          /E29_D_Int_Door_FL$/,
          /E29_D_Glass_FL$/,
          /E29_D_Body_RMirror_L$/,
          /E29_D_Body_RMirror_TopL$/,
          /E29_D_Body_RMirror_TopL_Normal$/,
          /E29_D_Glass_BackLens_FL$/,
          /E29_D_Lamps_BackLens_FL$/,
          /^蓝灯001$/,
          /E29_D_Body_Door_FL_Radar$/,
        ],
        pivot: 'autoDoor',
        axis: [0, 1, 0],
        sign: -1,
        max: 1.22,
      },
      doorFR: {
        nodes: [
          /E29_D_Body_Door_FR$/,
          /E29_D_Int_Door_FR$/,
          /E29_D_Glass_FR$/,
          /E29_D_Body_RMirror_R$/,
          /E29_D_Body_RMirror_TopR$/,
          /E29_D_Body_RMirror_TopR_Normal$/,
          /E29_D_Glass_BackLens_FR$/,
          /E29_D_Lamps_BackLens_FR$/,
          /E29_D_Body_Door_FR_Radar$/,
        ],
        pivot: 'autoDoor',
        axis: [0, 1, 0],
        sign: 1,
        max: 1.22,
      },
      doorRL: { nodes: [/E29_D_Body_Door_BL$/, /E29_D_Int_Door_BL$/, /E29_D_Glass_BL$/], pivot: 'autoDoor', axis: [0, 1, 0], sign: -1, max: 1.15 },
      doorRR: { nodes: [/E29_D_Body_Door_BR$/, /E29_D_Int_Door_BR$/, /E29_D_Glass_BR$/], pivot: 'autoDoor', axis: [0, 1, 0], sign: 1, max: 1.15 },
      hood: { nodes: [/E29_D_Body_Hood$/], pivot: 'autoHood', axis: [0, 0, 1], sign: 1, max: 0.78 },
      trunk: {
        nodes: [/E29_D_Body_Trunk$/, /E29_D_Glass_LiftGate$/, /E29_D_Glass_BackLens_Trunk$/, /E29_D_Lamps_Trunk$/, /E29_D_Lamps_Trunk001$/, /E29_D_Int_Trunk$/],
        pivot: 'autoTrunk',
        axis: [0, 0, 1],
        sign: -1,
        max: 1.05,
      },
      // 充电口盖（右后翼子板，绕后缘竖轴外翻）
      charge: { nodes: [/E29_D_Body_TankCorver$/], pivot: [-2.03, 0.72, 0.925], axis: [0, 1, 0], sign: -1, max: 1.15 },
      // 主动尾翼：升起姿态已写在节点里，闭合时归零并落到盖板位置
      spoiler: { type: 'lift', parent: 'trunk', nodes: [/E29_D_Body_Spoiler_C1$/], closedOffset: [0.07, -0.034, 0], hideClosed: [/E29_D_Body_Spoiler_C0$/], showOpen: [/E29_D_Body_Trunk_C1$/] },
      // 鹏翼门（剪刀门）版本：节点自带"打开"姿态
      scissorFL: {
        nodes: [/E29_D_Body_Door_FL001$/, /E29_D_Int_Door_FL001$/, /E29_D_Body_RMirror_L001$/, /E29_D_Body_RMirror_TopL001$/, /^蓝灯002$/],
        pivot: 'pose',
      },
      scissorFR: {
        nodes: [/E29_D_Body_Door_FR001$/, /E29_D_Int_Door_FR001$/, /E29_D_Body_RMirror_R001$/, /E29_D_Body_RMirror_TopR001$/, /E29_D_Lamps_BackLens_FR001$/],
        pivot: 'pose',
      },
    },
    scissor: { glass: { FL: /E29_D_Glass_FL$/, FR: /E29_D_Glass_FR$/ } },
  },

  m03: {
    id: 'm03',
    name: 'MONA M03',
    tagline: 'AI 智能纯电掀背轿跑',
    body: 'assets/models/m03/MONA-0814-2-zzg.glb',
    hdr: 'assets/hdr/M03_2024.8.07.hdr', // 官网配置器同款环境光
    bboxNodes: /Object006/,
    frontHint: /cover_front_L0001$/,
    // 轮心位置由 car.calibrateAxles() 标定（原始坐标系，y 为轮心离地高度）
    axle: { front: { x: 1.469, y: 0.345 }, rear: { x: -1.329, y: 0.349 } },
    track: { front: 1.628, rear: 1.628 },
    wheels: { url: 'assets/models/m03_wheels/wheel_all_20240819.glb', variant: 'wheel_18' },
    hide: [],
    interiorNodes: [/_8043$/, /_8251$/, /_8062$/],
    // 官方模型里机盖/尾门的外板被重复放了多份（深色外饰网格里一份、漆面网格里一份），
    // 标准 PBR 渲染下深色那份会盖住车漆。真正的外板是 group 里的漆面蒙皮，这里删掉重复面。
    removeComponents: [
      // 机盖外板的重复面
      { from: /^cover_front_L0$/, select: { bbox: [1.0, 0.6, -0.9, 2.4, 1.05, 0.9], minArea: 0.5 } },
    ],
    cleanup: [
      // 与尾门外板重合的重复面（浅灰色窗框等）
      { target: /^cover_back_L0_002$/, against: /cover_back_L0001$/ },
      { target: /^cover_front_L0$/, against: /cover_back_L0001$/ },
    ],
    extract: [
      // 机舱盖板：把机盖形状的那份重复面拆出来并下移 3cm，机盖打开时可见
      { from: /_4047$/, material: /Other_Exterior/, select: { uv: [0.0, 0.0, 0.25, 0.17], bbox: [1.0, 0.6, -0.9, 2.4, 1.05, 0.9] }, name: 'hoodCover', as: 'dark', offset: [0, -0.03, 0] },
      // 尾门内侧等剩余漆面
      { from: /^cover_front_L0$/, select: { bbox: [-2.4, 0.6, -0.8, -1.15, 1.4, 0.8] }, name: 'trunkLidRest', as: 'paint' },
    ],
    materials: {
      paint: /outside_paint_L0/,
      glass: /@glass|glass_top/,
      glassInner: /glass_int/,
      glassVariants: [
        { match: /Car_LOD0$/, opacity: 0.2, reflect: 0.7 },
        { match: /cover_back_L0$/, opacity: 0.34, reflect: 0.5 },
        { match: /_8253$/, opacity: 0.8, reflect: 0.22 },
        { match: /.*/, opacity: 0.42, reflect: 0.85 },
      ],
      lights: {
        head: { match: /^白灯/, color: 0xf2f6ff, on: 3.2, off: 0 },
        tail: { match: /^红灯/, color: 0xff1418, on: 2.6, off: 0 },
        lamp: { match: /light_mat/, color: 0xffffff, on: 1.6, off: 0.1 },
      },
      interior: { seat: /Cloth1_Interior/, trim: /Leather/ },
    },
    paint: { metalness: 0.6, roughness: 0.36 },
    colors: [
      { id: 'luolan', name: '罗兰紫', hex: '#6d5b8c' },
      { id: 'niuyou', name: '牛油果绿', hex: '#7d8f4e' },
      { id: 'weiyue', name: '微月灰', hex: '#8c9096' },
      { id: 'anye', name: '暗夜黑', hex: '#0c0d10' },
      { id: 'xingyun', name: '星云白', hex: '#eef0f2' },
      { id: 'xinghan', name: '星瀚米', hex: '#d9cfbd' },
      { id: 'yingluo', name: '樱珞粉', hex: '#e6b9c6' },
    ],
    defaultColor: 'luolan',
    interiorThemes: {
      chenwu: { name: '晨雾灰', seat: '#c6c9ce', trim: '#c6c9ce', kitTrim: '#26282d' },
      yemu: { name: '夜幕灰', seat: '#3b3d43', trim: '#3b3d43', kitTrim: '#1b1c20' },
      fuxiao: { name: '拂晓紫', seat: '#8676a4', trim: '#8676a4', kitTrim: '#27242f' },
      qiyu: { name: '气宇灰', seat: '#d5d3d2', trim: '#d5d3d2', kitTrim: '#26282d' }, // 官方色卡取色
    },
    defaultInterior: 'chenwu',
    // 官方模型缺座椅/仪表台/方向盘/中控屏，用参数化内饰件补齐（坐标为车体坐标系）
    interiorKit: {
      floorY: 0.37,
      seatFront: { x: 0.1, y: 0.48, z: 0.37, width: 0.5, cushionLen: 0.5, backH: 0.58, headH: 0.18, recline: 22 },
      seatRear: { x: -0.82, y: 0.5, width: 1.28, cushionLen: 0.47, backH: 0.56, recline: 24 },
      dash: { xFront: 1.33, xRear: 0.8, yTop: 0.95, yBottom: 0.6, halfWidth: 0.64 },
      steering: { x: 0.56, y: 0.93, z: -0.37, diameter: 0.37, tiltDeg: 22 },
      screen: { x: 0.74, y: 1.02, z: 0, w: 0.345, h: 0.215, tiltDeg: 12 },
      console: { x0: -0.1, x1: 0.8, halfWidth: 0.115, yTop: 0.63 },
      pedals: { x: 0.98, y: 0.45, z: -0.33 },
    },
    screens: [{ id: 'center', type: 'center', kit: 0 }],
    health: {
      dms: [0.84, 0.98, -0.37],
      driverHead: [0.02, 1.13, -0.37],
      chest: [0.05, 0.85, -0.37],
      mirror: [0.33, 1.27, 0],
      wheel: { center: [0.56, 0.93, -0.37], normal: [-0.927, 0.375, 0], u: [0, 0, 1], v: [0.375, 0.927, 0], radius: 0.185 },
      seats: [
        { kit: 0, cushion: { origin: [-0.12, 0.0, -0.15], du: [0.42, 0, 0], dv: [0, 0, 0.3] }, back: { origin: [0, 0.08, -0.15], du: [0, 0.42, 0], dv: [0, 0, 0.3] } },
        { kit: 1, cushion: { origin: [-0.12, 0.0, -0.15], du: [0.42, 0, 0], dv: [0, 0, 0.3] }, back: { origin: [0, 0.08, -0.15], du: [0, 0.42, 0], dv: [0, 0, 0.3] } },
      ],
      mics: [[0.0, 1.34, -0.37], [0.0, 1.34, 0.37], [-0.85, 1.36, -0.37], [-0.85, 1.36, 0.37]],
      seatRearX: -0.8,
    },
    air: {
      dashX: 0.8, dashY: 0.86, floorY: 0.37, roofY: 1.4, xRear: -1.35, halfWidth: 0.72,
      rearVent: [-0.12, 0.6, 0],
      ret: [0.92, 0.52, 0.3], filter: [1.1, 0.75, 0.3], pm: [0.8, 0.88, 0.3],
    },
    cabinBounds: [-1.4, 0.5, -0.72, 0.75, 1.3, 0.72],
    chassis: { drive: 'FWD', air: false, clearance: 0.15, battery: { label: '磷酸铁锂电池包 · 51.8 kWh', rows: 2, cols: 7 } },
    cabin: {
      driver: { eye: [0.02, 1.13, -0.37], look: [0.6, 0.85, -0.12] },
      passenger: { eye: [0.02, 1.13, 0.37], look: [0.6, 0.85, 0.0] },
      rear: { eye: [-1.15, 1.08, 0], look: [0.3, 0.8, 0] },
    },
    hinges: {
      doorFL: { nodes: [/door_lf_L0$/, /win_lf_L0$/], pivot: 'autoDoor', axis: [0, 1, 0], sign: -1, max: 1.22 },
      doorFR: { nodes: [/door_rf_L0$/, /win_rf_L0$/], pivot: 'autoDoor', axis: [0, 1, 0], sign: 1, max: 1.22 },
      doorRL: { nodes: [/door_lb_L0$/, /win_lb_L0$/], pivot: 'autoDoor', axis: [0, 1, 0], sign: -1, max: 1.15 },
      doorRR: { nodes: [/door_rb_L0$/, /win_rb_L0$/], pivot: 'autoDoor', axis: [0, 1, 0], sign: 1, max: 1.15 },
      hood: { nodes: [/cover_front_L0001$/], pivot: 'autoHood', axis: [0, 0, 1], sign: 1, max: 0.78 },
      trunk: {
        nodes: [/cover_back_L0001$/, /^trunkLidRest$/, /^cover_back_L0_002$/, /^cover_back_L0$/, /cover_back_L0_001$/, /cover_back_L0_004$/, /^pasted__Logo_Xpeng$/],
        pivot: 'autoTrunk',
        axis: [0, 0, 1],
        sign: -1,
        max: 1.05,
      },
    },
  },
};

export const MODEL_ORDER = ['p7n', 'm03'];
