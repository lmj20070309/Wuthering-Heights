//enum定义的内容不能改变
export enum RelationType{
  couple='夫妻',
  sister='兄弟姐妹',
  parent='父母子女',
  lover='恋人',
  enemy='宿敌',
  friend='朋友',
  host='房东租客',
  master='主仆',
}

export interface Person{
  id:string;
  name:string;
}

export interface Edge{
  pointid:string;
  type:RelationType;
}