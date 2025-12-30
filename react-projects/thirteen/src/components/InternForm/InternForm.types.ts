import type { Intern } from "../Main/Main.types";
export interface InternFormProps {
    title: string;
    intern?: Intern
    onSave: (data: Intern) => void;
} 
