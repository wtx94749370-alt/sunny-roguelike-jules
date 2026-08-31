import { LocationNode } from './types';

export const ALL_LOCATIONS: LocationNode[] = [
  {
    id: 'loc_store',
    name: '阳光24h便利店',
    description: '自动门已经损坏，货架上还摆着没卖完的黄桃罐头和牛奶。货架间偶尔传来包装袋的沙沙声。',
    icon: 'Store',
    riskLevel: 'LOW',
    apCost: 1,
    tags: ['食物补给', '安全区域', '低风险'],
    lootFocus: '食物与基础医疗物品',
    bgGradient: 'from-amber-100 to-orange-100'
  },
  {
    id: 'loc_apartment',
    name: '安居花园居民楼',
    description: '老旧的五层居民楼，走廊里挂着晾晒的衣物。许多房间房门紧锁，传出轻微的对话或敲击声。',
    icon: 'Building',
    riskLevel: 'MEDIUM',
    apCost: 1,
    tags: ['NPC事件', '钥匙门禁', '中等风险'],
    lootFocus: '各种杂物、工具与钥匙',
    bgGradient: 'from-orange-100 to-amber-200'
  },
  {
    id: 'loc_clinic',
    name: '社区爱心诊所',
    description: '空气中散发着消毒水与香草的混合气味。药柜大多被打碎，但地下药品库依然完好。',
    icon: 'Cross',
    riskLevel: 'MEDIUM',
    apCost: 2,
    tags: ['高级医疗', '中危区域', '密室钥匙'],
    lootFocus: '专业药品与急救包',
    bgGradient: 'from-emerald-100 to-teal-100'
  },
  {
    id: 'loc_park',
    name: '落日中央公园',
    description: '原本热闹的公园长满了暖黄色的奇异长草。湖边停着几只长着两只尾巴的圆滚滚大鹅。',
    icon: 'Trees',
    riskLevel: 'MEDIUM',
    apCost: 1,
    tags: ['奇遇随机', '隐藏分支', '特殊遭遇'],
    lootFocus: '奇遇技能与特殊挂件',
    bgGradient: 'from-green-100 to-emerald-200'
  },
  {
    id: 'loc_subway',
    name: '黄昏地铁站三号线',
    description: '通往地下的电梯已停运。黑暗的隧道里泛着微弱的荧光，深处有某种沉重而有规律的呼噜声。',
    icon: 'TrainTrack',
    riskLevel: 'HIGH',
    apCost: 2,
    tags: ['高危险度', '稀有装备', 'Boss遭遇'],
    lootFocus: '稀有高阶装备与强力武器',
    bgGradient: 'from-purple-100 to-rose-200'
  }
];
