export interface Todo {
    id : number ;
    title : string ;
    description : string;
    category : string ; 
    isCompleted  :boolean;
    createdAt : string ;
    updatedAt: string | null;
}
