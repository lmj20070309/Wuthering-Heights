export interface Profile {
  summary: string;      
  plot: string;         
  image?: string;       
}

export const profiles: Record<string, Profile>= {
  heathcliff: {
    summary: "吉普赛弃儿，被恩肖家收养。性格阴郁、偏执，深爱凯瑟琳。",
    plot: "自幼被亨德利虐待，与凯瑟琳相爱。凯瑟琳嫁给林顿后出走，三年后归来复仇，最终在疯狂与思念中死去。",
    image: "/public/heathcliff.png"
  },
  catherine: {
    summary: "恩肖家女儿，美丽而任性。深爱希斯克利夫，却选择嫁给埃德加·林顿。",
    plot: "与希斯克利夫在荒原上成长，产生激烈爱情。因社会地位嫁给林顿，最终在精神崩溃中早逝。",
    image: "/public/catherine.png"
  },
  earnshaw:{
    summary: "呼啸山庄的老主人.性格善良淳朴、心软重情义，有点固执偏爱，待人宽厚，但不善管教子女。",
    plot: "从利物浦收养孤儿希斯克利夫并格外偏爱,引发亲生儿子辛德雷的嫉恨。他去世后，辛德雷掌权虐待希斯克利夫，为全书的恩怨悲剧埋下伏笔。",
    image: "/public/earnshaw.png"
  },
  edgar: {
    summary: "林顿家温文尔雅的继承人，凯瑟琳的丈夫。",
    plot: "深爱凯瑟琳，对希斯克利夫抱有敌意。在妻子死后独自抚养女儿凯茜。",
    image: "/public/edgar.png"
  },
  isabella: {
    summary: "埃德加的妹妹，美丽天真。被希斯克利夫利用并与其私奔。",
    plot: "迷恋希斯克利夫，婚后遭冷遇，最终逃离，生下一子林顿·希斯克利夫。",
    image: "/public/isabella.png"
  },
  hindley: {
    summary: "恩肖家长子，凯瑟琳的哥哥。嫉妒希斯克利夫，性情暴虐。",
    plot: "父亲死后虐待希斯克利夫，妻子弗朗西斯死后堕落酗酒，最终被希斯克利夫夺走家产。",
    image: "/public/hindley.png"
  },
  frances: {
    summary: "亨德利·恩肖的妻子。",
    plot: "与亨德利结婚后不久因肺病去世。",
    image: ""  // 
  },
  hareton: {
    summary: "亨德利之子，被希斯克利夫抚养长大却保留了善良本性。",
    plot: "被希斯克利夫贬为仆人，不识字，后与凯茜相爱，最终获得幸福。",
    image: "/public/hareton.png"
  },
  cathy: {
    summary: "凯瑟琳与埃德加的女儿，聪明善良。",
    plot: "被迫嫁给林顿·希斯克利夫，守寡后与哈里顿相爱，成为画眉田庄与呼啸山庄和解的象征。",
    image: "/public/cathy.png"
  },
  linton_heath: {
    summary: "希斯克利夫与伊莎贝拉的儿子，病弱自私。",
    plot: "被希斯克利夫当作复仇工具，强迫凯茜嫁给他，最终早夭。",
    image: "/public/linton_heath.png"
  },
  nelly: {
    summary: "呼啸山庄的女管家兼叙述者，见证两代人恩怨。",
    plot: "服务恩肖、林顿两家，向洛克伍德讲述整个故事。",
    image: "/public/nelly.png"  
  },
  lockwood: {
    summary: "画眉田庄的租客，故事的倾听者。",
    plot: "前往呼啸山庄拜访房东希斯克利夫，从耐莉口中得知往事。",
    image: ""
  },
  joseph: {
    summary: "呼啸山庄的老仆人，性情乖僻。",
    plot: "虔诚但尖酸，始终服侍呼啸山庄。",
    image: ""
  }
  
};