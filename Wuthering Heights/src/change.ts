import { RelationshipGraph } from './graph';
import { Person, RelationType } from './types';

//增加人物
export function addPerson(graph:RelationshipGraph,person:Person):void{
    if(graph.name[person.id])
        return;
    graph.addPerson(person);
}

//删除人物
export function deletePerson(graph:RelationshipGraph,id:string):void{
    if(!graph.name[id])
        return;
    delete graph.name[id];
    delete graph.list[id];
    for(const otherid in graph.list){
        //新盒子 = 旧盒子.filter(纸条 => 纸条上的名字 !== "小明")
        graph.list[otherid]=graph.list[otherid].filter(edge=>edge.pointid!==id);
    }
}

//修改人物姓名
export function updatePerson(graph:RelationshipGraph,newname:string,id:string):void{
    if(graph.name[id]){
        graph.name[id].name=newname;
    }
}

//添加人物关系
export function addRelation(graph:RelationshipGraph,id1:string,id2:string,type:RelationType):void{
    graph.addRelationship(id1,id2,type);
} 

//删除人物关系
export function deleteRelation(graph:RelationshipGraph,id1:string,id2:string):void{
    if(graph.list[id1]){
        graph.list[id1]=graph.list[id1].filter(edge=>edge.pointid!==id2);
    }
    if(graph.list[id2]){
        graph.list[id2]=graph.list[id2].filter(edge=>edge.pointid!==id1);
    }
}

//修改人物关系
export function updateRelation(graph:RelationshipGraph,id1:string,id2:string,newtype:RelationType):void{
    if(graph.list[id1]){
        //for...in遍历的是list:Record<string,Edge[]>={};里面的键，也就是string
        //for...of遍历的是里面的值，也就是Edge[]这个数组中的每个元素
        for (const edge of graph.list[id1]){
            if(edge.pointid===id2){
                edge.type=newtype;
                break;
            }
        }
    }
    if(graph.list[id2]){
        for (const edge of graph.list[id2]){
            if(edge.pointid===id1){
                edge.type=newtype;
                break;
            }
        }
    }
}
