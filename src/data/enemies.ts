import { Enemy } from './types';

export const ALL_ENEMIES: Enemy[] = [
  {
    id: 'e_fluffy_pup',
    name: '毛绒狂暴幼犬',
    maxHp: 25,
    currentHp: 25,
    atk: 6,
    def: 1,
    description: '看上去像一只圆滚滚的柯基，但嘴里咬着一把会发光的荧光飞镖。不要被它的摇尾巴骗了！',
    icon: 'Dog',
    dropItemId: 'i_canned_peach'
  },
  {
    id: 'e_vending_box',
    name: '暴躁自动售货机',
    maxHp: 40,
    currentHp: 40,
    atk: 8,
    def: 4,
    description: '一台长出了两条机械短腿的红黄色售货机，会疯狂喷射冰镇金属易拉罐作为弹药。',
    icon: 'Box',
    specialAbility: '每 2 回合喷射易拉罐，造成 12 点破甲伤害',
    dropItemId: 'i_energy_drink'
  },
  {
    id: 'e_clock_shadow',
    name: '狂乱打卡机',
    maxHp: 32,
    currentHp: 32,
    atk: 7,
    def: 2,
    description: '写字楼门口打卡机异化形成的实体，发出一阵阵“加班打卡成功”的空洞电子音。',
    icon: 'Clock',
    dropItemId: 'i_exp_milk'
  },
  {
    id: 'e_courier_ghost',
    name: '迷路快递纸箱人',
    maxHp: 35,
    currentHp: 35,
    atk: 9,
    def: 3,
    description: '由几十个废弃快递盒拼凑而成的奇怪人形，手里紧紧抱住一个未拆封的神秘包裹。',
    icon: 'Package',
    dropItemId: 'i_crowbar'
  },
  {
    id: 'e_pigeon_swarm',
    name: '落日双头鸽领主',
    maxHp: 50,
    currentHp: 50,
    atk: 10,
    def: 3,
    description: '公园里的鸽子融合成的巨大鸟型异象，戴着一顶歪斜的暖黄色草帽，眼神十分威严。',
    icon: 'Bird',
    dropItemId: 'i_baseball_bat'
  },

  // --- DAY 3 / SUBWAY MINI-BOSS ---
  {
    id: 'e_boss_sun_goose',
    name: '【高危异象】落日霸王大鹅',
    maxHp: 85,
    currentHp: 85,
    atk: 14,
    def: 5,
    description: '高耸达三米的巨大暖黄色软萌大鹅！脖子上系着红色领结，翅膀一挥就能掀起强烈的夕阳风暴！',
    icon: 'Crown',
    isBoss: true,
    specialAbility: '【霸王拧】每 3 回合造成 22 点重击并附带震慑效果',
    dropItemId: 'i_anomaly_blade'
  }
];
