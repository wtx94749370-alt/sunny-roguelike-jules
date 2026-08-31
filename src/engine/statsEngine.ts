import { GameState } from './gameEngine';

export interface BuildSynergyEvaluation {
  title: string;
  synergyScore: number;
  description: string;
  tags: string[];
}

export function evaluatePlayerBuild(state: GameState): BuildSynergyEvaluation {
  let scoreGambler = 0;
  let scoreScavenger = 0;
  let scoreLowHp = 0;
  let scoreHoarder = 0;

  // Evaluate Talent
  if (state.talent) {
    if (state.talent.category === 'LUCK' || state.talent.id === 't_gambler_fate') scoreGambler += 35;
    if (state.talent.category === 'EXPLORE' || state.talent.id === 't_scavenger_king') scoreScavenger += 35;
    if (state.talent.id === 't_low_hp_shadow' || state.talent.id === 't_stubborn_walk') scoreLowHp += 35;
    if (state.talent.id === 't_hoarder_master' || state.talent.id === 't_pockets_plus') scoreHoarder += 35;
  }

  // Evaluate Skills
  for (const skill of state.skills) {
    if (skill.buildSynergy === 'GAMBLER') scoreGambler += 25;
    if (skill.buildSynergy === 'SCAVENGER') scoreScavenger += 25;
    if (skill.buildSynergy === 'LOW_HP') scoreLowHp += 25;
    if (skill.buildSynergy === 'HOARDER') scoreHoarder += 25;
  }

  // Evaluate Inventory
  if (state.inventory.length >= 6) scoreHoarder += 20;

  const maxScore = Math.max(scoreGambler, scoreScavenger, scoreLowHp, scoreHoarder);

  if (maxScore === scoreGambler && scoreGambler >= 30) {
    return {
      title: '赌徒绝唱 Build',
      synergyScore: scoreGambler,
      description: '将胜负押在概率与发牌员的善意上。失败越多次，下一次越势不可挡！',
      tags: ['连败补偿', '概率掌控', '逆天改命']
    };
  }

  if (maxScore === scoreScavenger && scoreScavenger >= 30) {
    return {
      title: '城市废品王 Build',
      synergyScore: scoreScavenger,
      description: '极具嗅觉的搜刮专家，连电线杆里的铜丝都不放过。越搜物资越丰厚！',
      tags: ['双重开箱', '地毯式搜刮', '物资充沛']
    };
  }

  if (maxScore === scoreLowHp && scoreLowHp >= 30) {
    return {
      title: '残血狂战士 Build',
      synergyScore: scoreLowHp,
      description: '只有走在悬崖边的人才能爆发出真正的潜能。生命越低，绝地反击越狠毒！',
      tags: ['濒死暴击', '暗道直觉', '背水一战']
    };
  }

  if (maxScore === scoreHoarder && scoreHoarder >= 30) {
    return {
      title: '超载屯囤鼠 Build',
      synergyScore: scoreHoarder,
      description: '把破烂堆砌成坚不可摧的要塞！背包越沉重，安全感越爆棚。',
      tags: ['杂物护甲', '破烂武器', '满载打击']
    };
  }

  return {
    title: '全能求生者 Build',
    synergyScore: 50,
    description: '灵活应变，善于使用手头的一切资源在落日都市中艰难挺进。',
    tags: ['战术均衡', '见招拆招', '落日探索']
  };
}

export function getRandomDeathEpitaph(): string {
  const epitaphs = [
    '“你觉得那只看起来很乖的硬核柯基应该不会咬人。”',
    '“你尝试用硬币给自动售货机投币，但踢了它一脚。”',
    '“你以为残血进高危地铁站能触发隐藏彩蛋，结果遭到了大鹅的霸王拧。”',
    '“你在便利店后门撬锁撬得太沉迷，没注意到身后的狂乱打卡机。”',
    '“你尝试和落日霸王大鹅讲道理，但它只发出了霸道的‘嘎’。”'
  ];
  return epitaphs[Math.floor(Math.random() * epitaphs.length)];
}
