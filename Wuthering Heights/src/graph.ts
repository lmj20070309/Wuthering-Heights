import { RelationType,Person,Edge } from "./types";

export class RelationshipGraph{
  //创建邻接表
  list:Record<string,Edge[]>={};
  //使显示出人物的中文名
  name:Record<string,Person>={};

  //建一个人物的空白页
  addPerson(person:Person){
    if(!this.list[person.id]){
      this.list[person.id]=[];
      this.name[person.id]=person;
    }
  }

  //把人物关系网加进空白页
  addRelationship(id1:string,id2:string,type:RelationType){
    this.list[id1].push({pointid:id2,type:type});
    this.list[id2].push({pointid:id1,type:type});
  }

  //查邻居
  findneighbor(id:string):string[]{
    const page=this.list[id];
    const neighbor=[];
    for(let i=0;i<page.length;i++){
      neighbor.push(page[i].pointid);
    }
    return neighbor;
  }

  //记录中文名
  getname():Person[]{
    return Object.values(this.name);
  }

  //把两人所有邻居放进allid并确保不重复
  getneighbor(id1:string,id2:string){
    const allid:string[]=[];
    //Record规定所有的属性名都是字符串，所有的属性值都是布尔值
    const added:Record<string, boolean> = {};

    function addid(id:string){
      if(!added[id]){
      added[id]=true;
      allid.push(id);
      }
    }

    addid(id1);
    addid(id2);
    const neighbor1=this.findneighbor(id1);
    const neighbor2=this.findneighbor(id2);
    for(let i=0;i<neighbor1.length;i++){
      addid(neighbor1[i]);
    }
    for(let i=0;i<neighbor2.length;i++){
      addid(neighbor2[i]);
    }

    //生成节点列表
    const nodes=[];
    for(let i=0;i<allid.length;i++){
      nodes.push({
        id:allid[i],
        label:this.name[allid[i]].name,
        iscenter:allid[i]===id1||allid[i]===id2
      });
    }

    //生成边列表
    const edges:{from:string;to:string;label:string}[]=[];
    for(let i=0;i<allid.length;i++){
      const now=allid[i];
      const relations=this.list[now];
      for(let j=0;j<relations.length;j++){
        const point=relations[j].pointid;
        const type=relations[j].type;

        let line=false;
        for(let k=0;k<allid.length;k++){
          if(point===allid[k]){
            line=true;
            break;
          }
        }
        if(!line)
          continue;

        //同一条线只画一次
        let draw=false;
        for(let m=0;m<edges.length;m++){
          if((edges[m].from===now&&edges[m].to===point)||
             (edges[m].from===point&&edges[m].to===now)){
              draw=true;
              break;
             }
        }
        if(!draw){
          edges.push({
            from:now,
            to:point,
            label:type
          });
        }
      }
    }
    return {nodes,edges};
  }
}

