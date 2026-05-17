import { RelationshipGraph } from './graph';
import { RelationType } from './types';

export function createGraph(): RelationshipGraph {
  const g = new RelationshipGraph();

  g.addPerson({ id: "heathcliff", name: "希斯克利夫" });
  g.addPerson({ id: "catherine", name: "凯瑟琳·恩肖" });
  g.addPerson({ id: "earnshaw", name: "老恩肖" })
  g.addPerson({ id: "edgar", name: "埃德加·林顿"});
  g.addPerson({ id: "isabella", name: "伊莎贝拉·林顿" });
  g.addPerson({ id: "hindley", name: "亨德利·恩肖"});
  g.addPerson({ id: "frances", name: "弗朗西斯"});
  g.addPerson({ id: "hareton", name: "哈里顿·恩肖"});
  g.addPerson({ id: "cathy", name: "凯茜·林顿"});
  g.addPerson({ id: "linton_heath", name: "林顿·希斯克利夫"});
  g.addPerson({ id: "nelly", name: "耐莉·迪恩",  });
  g.addPerson({ id: "lockwood", name: "洛克伍德", });
  g.addPerson({ id: "joseph", name: "约瑟夫", });

  g.addRelationship("catherine", "heathcliff", RelationType.lover);
  g.addRelationship("catherine", "edgar", RelationType.couple);
  g.addRelationship("catherine", "earnshaw", RelationType.parent)
  g.addRelationship("hindley", "earnshaw", RelationType.parent)
  g.addRelationship("catherine", "hindley", RelationType.sister);
  g.addRelationship("hindley", "frances", RelationType.couple);
  g.addRelationship("hindley", "hareton", RelationType.parent);
  g.addRelationship("frances", "hareton", RelationType.parent);
  g.addRelationship("edgar", "isabella", RelationType.sister);
  g.addRelationship("edgar", "cathy", RelationType.parent);
  g.addRelationship("catherine", "cathy", RelationType.parent);
  g.addRelationship("heathcliff", "isabella", RelationType.couple);
  g.addRelationship("heathcliff", "linton_heath", RelationType.parent);
  g.addRelationship("isabella", "linton_heath", RelationType.parent);
  g.addRelationship("cathy", "linton_heath", RelationType.couple);
  g.addRelationship("cathy", "hareton", RelationType.lover);
  g.addRelationship("heathcliff", "hindley", RelationType.enemy);
  g.addRelationship("heathcliff", "edgar", RelationType.enemy);
  g.addRelationship("lockwood", "nelly", RelationType.host);
  g.addRelationship("nelly", "cathy", RelationType.master);
  g.addRelationship("joseph", "earnshaw", RelationType.master)
  g.addRelationship("nelly", "earnshaw", RelationType.master)

  return g;
}