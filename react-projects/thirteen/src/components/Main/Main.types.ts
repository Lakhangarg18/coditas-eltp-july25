export interface MainProps {
    internList: Intern[]
    onEdit: (intern: Intern) => void;
    onDelete: (intern: Intern) => void;
} 

export interface Intern { 
    id: string; 
    name: string; 
    age: string;
    email: string; 
    password: string; 
}