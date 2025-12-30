import type { FormEvent } from "react";
import Button from "../Button/Button.tsx";
import Input from "../Input/Input.tsx";
import type { Intern } from "../Main/Main.types.ts";
import styles from "./InternForm.module.scss"
import type { InternFormProps } from "./InternForm.types.ts"

const InternForm = ({ title, intern, onSave }: InternFormProps) => {

    const onSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.target as HTMLFormElement);
        let internToSave: Intern = { id: intern?.id || "", name: '', email: '', password: '', age: '' };
        for (let [key, value] of formData) {
            internToSave[key as keyof Intern] = value as string;
        }

        onSave(internToSave);
    }

    return (
        <div className={styles.InternForm}>
            <h2>{title}</h2>

            <form className={styles.Form} onSubmit={onSubmit}>
                <Input 
                    name="name" 
                    placeholder="Name" 
                    defaultValue={intern?.name} 
                />

                <Input 
                    name="email" 
                    placeholder="Email" 
                    defaultValue={intern?.email} 
                />

                <Input 
                    name="age" 
                    placeholder="Age" 
                    defaultValue={intern?.age} 
                />

                <Input 
                    name="password" 
                    type="password" 
                    placeholder="password" 
                    defaultValue={intern?.password}
                />

                <div className={styles.Submit}>
                    <Button primary>Submit</Button>
                </div>
            </form>
        </div>
    )
};

export default InternForm 
