import { GameEvent } from './types';

export const ALL_EVENTS: GameEvent[] = [
  // --- CONVENIENCE STORE EVENTS ---
  {
    id: 'ev_store_locked_pantry',
    title: '便利店的上锁储藏室',
    locationId: 'loc_store',
    description: '在便利店后方有一扇厚重的金属门，上面贴着“员工专享”的字样，把手上挂着一把沉重的老式黄铜锁。',
    options: [
      {
        id: 'opt_store_key',
        text: '【使用钥匙】用【黄铜旧钥匙】开启储藏室',
        reqItem: 'BRASS_KEY',
        outcome: {
          logText: '钥匙完美匹配！你在储藏室里找到了整箱未开封的黄桃罐头和急救箱。',
          getItemIds: ['i_canned_peach', 'i_medical_kit'],
          statLuckIncrease: 5
        }
      },
      {
        id: 'opt_store_crowbar',
        text: '【暴力破门】使用【物理学圣剑(撬棍)】砸开门锁',
        reqItem: 'CROWBAR',
        outcome: {
          logText: '撬棍一发力，锁扣剧烈断裂！门后掉出一盒能量饮料和止血纱布。',
          getItemIds: ['i_energy_drink', 'i_bandage']
        }
      },
      {
        id: 'opt_store_pick',
        text: '【尝试开锁】靠手感撬锁（判定成功率 60%）',
        reqSkill: 's_lockpick_master',
        outcome: {
          logText: '你的巧手在锁孔内轻轻拨动，“咔哒”一声，门开了！',
          getItemIds: ['i_exp_milk', 'i_firecracker']
        }
      },
      {
        id: 'opt_store_talent_hoard',
        text: '【垃圾山经验】利用撬开缝隙顺走外围罐头',
        reqTalentCategory: 'RESOURCE',
        outcome: {
          logText: '凭借丰富的垃圾堆搜刮经验，你从缝隙里掏出了一盒临期牛奶。',
          getItemIds: ['i_exp_milk']
        }
      },
      {
        id: 'opt_store_leave',
        text: '【离开】太危险了，转身离开',
        outcome: {
          logText: '你决定不冒风险，继续去别处查看。'
        }
      }
    ]
  },
  {
    id: 'ev_store_vending_anomaly',
    title: '嗡嗡作响的自动售货机',
    locationId: 'loc_store',
    description: '一台自动售货机屏幕闪烁着暖黄色的汉字：“插入规则硬币，投递命运”。角落里似乎有什么东西在猛烈抖动。',
    options: [
      {
        id: 'opt_vend_coin',
        text: '【投币】投入【神秘纪念币】',
        reqItem: 'LUCKY_COIN',
        outcome: {
          logText: '售货机发出了欢快的童谣音乐，吐出了一把【签名棒球棍】和【怪味红牛】！',
          getItemIds: ['i_baseball_bat', 'i_energy_drink']
        }
      },
      {
        id: 'opt_vend_kick',
        text: '【猛踢一脚】狠狠朝售货机侧面踹过去',
        outcome: {
          logText: '售货机被踹得一阵剧烈摇晃，突然长出两条机械腿把你顶飞！触发战斗！',
          hpChange: -5,
          triggerCombatEnemyId: 'e_vending_box'
        }
      },
      {
        id: 'opt_vend_scavenge',
        text: '【地毯搜刮】摸索售货机底部的退币口',
        outcome: {
          logText: '你在退币口里掏出了一些硬币和包装完好的黄桃罐头！',
          getItemIds: ['i_canned_peach']
        }
      }
    ]
  },

  // --- APARTMENT BUILDING EVENTS ---
  {
    id: 'ev_apt_strange_neighbor',
    title: '302室的奇怪邻居',
    locationId: 'loc_apartment',
    description: '防盗门开了一条小缝，里面传出老奶奶和蔼的声音：“年轻人，落日要挂上了，能帮我找找我的小熊挂件吗？”',
    options: [
      {
        id: 'opt_neighbor_give_bear',
        text: '【归还挂件】递出【小熊毛绒挂件】',
        reqItem: 'i_toy_pendant',
        outcome: {
          logText: '老奶奶高兴极了，塞给你一本【黄昏观察日志】和一把【高级医生通行卡】！',
          getItemIds: ['i_dusk_journal', 'i_clinic_pass'],
          statLuckIncrease: 10
        }
      },
      {
        id: 'opt_neighbor_chat',
        text: '【温和询问】向她打听这个城市的规则',
        outcome: {
          logText: '老奶奶微笑道：“记住，太阳落山前一定要离大鹅远一点……” 你获得了行动力恢复！',
          apChange: 2,
          hpChange: 5
        }
      },
      {
        id: 'opt_neighbor_bargain',
        text: '【规则漏洞·交易】使用垃圾交换她的储备物资',
        reqTalentCategory: 'RESOURCE',
        outcome: {
          logText: '你用半盒废报纸换到了老奶奶珍藏的【便携急救箱】！',
          getItemIds: ['i_medical_kit']
        }
      },
      {
        id: 'opt_neighbor_force',
        text: '【强行推门】尝试推开防盗门搜查室内',
        outcome: {
          logText: '门后突然飞出一群狂乱打卡机！把你狠狠撞倒！',
          hpChange: -12,
          triggerCombatEnemyId: 'e_clock_shadow'
        }
      }
    ]
  },
  {
    id: 'ev_apt_rooftop_sunset',
    title: '天台的暖色夕阳',
    locationId: 'loc_apartment',
    description: '推开天台铁门，暖洋洋的夕阳洒遍整个城市。废弃大楼上长满了金黄色的羽毛，令人感到异常安宁。',
    options: [
      {
        id: 'opt_roof_rest',
        text: '【沐浴夕阳】在天台长凳上休息片刻',
        outcome: {
          logText: '温暖的阳光抚平了你的疲惫。生命值恢复 20 点！',
          hpChange: 20
        }
      },
      {
        id: 'opt_roof_low_hp',
        text: '【濒死直觉】发现天台水箱后隐藏的废弃木箱',
        reqMinHpRatio: 0.35,
        outcome: {
          logText: '在残血引发的敏锐直觉下，你在水箱阴影里找到了一件【加厚牛仔夹克】！',
          getItemIds: ['i_denim_jacket']
        }
      },
      {
        id: 'opt_roof_lookout',
        text: '【远眺观察】观察城市异常区域的分布',
        outcome: {
          logText: '你领悟了异象移动的规律，获得了技能【地毯式搜刮】！',
          getSkillId: 's_scavenge_pulse',
          apChange: 1
        }
      }
    ]
  },

  // --- COMMUNITY CLINIC EVENTS ---
  {
    id: 'ev_clinic_dispensary',
    title: '社区诊所的药品锁柜',
    locationId: 'loc_clinic',
    description: '诊所药房内有一排高档不锈钢药品保管柜，绿色的电子指示灯正在规则闪烁。',
    options: [
      {
        id: 'opt_clinic_pass',
        text: '【刷卡开启】使用【主任医师通行卡】',
        reqItem: 'CLINIC_CARD',
        outcome: {
          logText: '绿灯变青，柜门自动打开！你获得了【便携急救箱】和【彩色催泪烟雾罐】！',
          getItemIds: ['i_medical_kit', 'i_smoke_can']
        }
      },
      {
        id: 'opt_clinic_skill',
        text: '【应急战伤处理】在诊所寻找现有药材现场包扎',
        reqSkill: 's_field_dressing',
        outcome: {
          logText: '利用专业知识，你用散落的消毒棉花和药水给自己制作了双份急救包。',
          getItemIds: ['i_bandage', 'i_medical_kit']
        }
      },
      {
        id: 'opt_clinic_search',
        text: '【翻找杂物】在翻倒的护士台上仔细搜寻',
        outcome: {
          logText: '你在一堆诊疗单下翻到了两包自制医用纱布。',
          getItemIds: ['i_bandage', 'i_bandage']
        }
      }
    ]
  },
  {
    id: 'ev_clinic_ambush',
    title: '阴暗诊察室里的动静',
    locationId: 'loc_clinic',
    description: '诊察室的帘子后面传出轻微的咳嗽声，地上拖着一条长长的彩色塑料丝带。',
    options: [
      {
        id: 'opt_clinic_flashlight',
        text: '【照亮光线】使用【强光手电筒】查看帘后',
        reqItem: 'FLASHLIGHT',
        outcome: {
          logText: '强光照亮了帘后，你发现了一只躲藏的纸箱人，并在它惊吓逃跑前抢到了包裹！',
          getItemIds: ['i_crowbar', 'i_exp_milk']
        }
      },
      {
        id: 'opt_clinic_attack',
        text: '【直接掀开】猛地拉开诊疗帘',
        outcome: {
          logText: '帘后冲出了一只迷路快递纸箱人！战斗触发！',
          triggerCombatEnemyId: 'e_courier_ghost'
        }
      }
    ]
  },

  // --- CENTRAL PARK EVENTS ---
  {
    id: 'ev_park_goose_lake',
    title: '落日湖畔的霸王鹅影',
    locationId: 'loc_park',
    description: '湖边漂浮着金色长草，草丛中央立着一只气势汹汹的巨大大鹅，它的眼神中闪烁着看穿游戏规则的光芒。',
    options: [
      {
        id: 'opt_park_bread',
        text: '【投喂美食】投喂【黄桃罐头】试图建立友好沟通',
        reqItem: 'i_canned_peach',
        outcome: {
          logText: '霸王鹅满意地咽下了黄桃，从羽毛里抖出一枚【神秘纪念币】和【物理学圣剑(撬棍)】！',
          getItemIds: ['i_lucky_coin', 'i_crowbar']
        }
      },
      {
        id: 'opt_park_phoenix',
        text: '【规则庇护】直面霸王鹅的威压',
        reqTalentCategory: 'SURVIVAL',
        outcome: {
          logText: '规则的庇护让你无视了大鹅的精神威压，它认可了你的实力，赠予你技能【背水一战】！',
          getSkillId: 's_desperate_strike'
        }
      },
      {
        id: 'opt_park_fight',
        text: '【直接亮家伙】拔出武器挑战这只霸主！',
        outcome: {
          logText: '霸王鹅发出一声震耳欲聋的“嘎——！”，张开三米宽的金色翅膀向你扑来！',
          triggerCombatEnemyId: 'e_boss_sun_goose'
        }
      },
      {
        id: 'opt_park_flee',
        text: '【悄悄溜走】蹑手蹑脚绕开湖边草丛',
        outcome: {
          logText: '你小心翼翼地退回了公园小路，没有惊动这尊大神。'
        }
      }
    ]
  },
  {
    id: 'ev_park_golden_chest',
    title: '长草丛中的泥泞宝箱',
    locationId: 'loc_park',
    description: '公园暖黄长草深处露出了半个木质宝箱的箱角，上面雕刻着微缩的草帽与飞鸟纹路。',
    options: [
      {
        id: 'opt_park_gambler',
        text: '【赌徒本能】相信自己的直觉猛拉箱盖',
        reqTalentCategory: 'LUCK',
        outcome: {
          logText: '凭借绝佳的运气，你完美避开了箱内的机关，开出了【有机玻璃防暴盾】！',
          getItemIds: ['i_riot_shield']
        }
      },
      {
        id: 'opt_park_open',
        text: '【谨慎清理】清理周围泥土后再打开',
        outcome: {
          logText: '你清理泥土开箱，得到了【大红爆竹】和一瓶【怪味红牛】！',
          getItemIds: ['i_firecracker', 'i_energy_drink']
        }
      }
    ]
  },

  // --- SUBWAY STATION EVENTS ---
  {
    id: 'ev_subway_terminal',
    title: '三号线终点站的极光',
    locationId: 'loc_subway',
    description: '深入地下三层，月台上泛着梦幻般的淡橙色极光。列车车门半开，车厢内漂浮着不属于这个现实的异象结晶。',
    options: [
      {
        id: 'opt_subway_crystal',
        text: '【触碰异象晶体】伸手握住悬浮的暖色晶体',
        outcome: {
          logText: '晶体融入了你的武器！你获得了稀有武器【规则晶体刺刀】！',
          getItemIds: ['i_anomaly_blade']
        }
      },
      {
        id: 'opt_subway_boss',
        text: '【探查深处】向地下隧道最深处的呼噜声走去',
        outcome: {
          logText: '隧道深处的巨影缓缓转过头来——那是【落日霸王大鹅】的领地！',
          triggerCombatEnemyId: 'e_boss_sun_goose'
        }
      },
      {
        id: 'opt_subway_smoke',
        text: '【烟雾掩护探索】拉开烟雾罐防范四周',
        reqItem: 'i_smoke_can',
        outcome: {
          logText: '在浓厚粉红烟雾掩护下，你在站长室洗劫了一整箱物资！',
          getItemIds: ['i_medical_kit', 'i_baseball_bat', 'i_dusk_journal']
        }
      }
    ]
  }
];
