import Button from "../Button/Button.tsx";
import styles from "./Main.module.scss"
import type { MainProps } from "./Main.types.ts"

const Main = ({ onEdit, onDelete, internList }: MainProps) => {
    return (
        <main className={styles.Main}>
            <div className={styles.TableContainer}>
                <table className={styles.Table}>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Age</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            internList.map(intern => (
                                <tr>
                                    <td>{intern.name}</td>
                                    <td>{intern.email}</td>
                                    <td>{intern.age}</td>
                                    <td className={styles.Actions}>
                                        <Button primary onClick={() => onEdit(intern)}>Edit</Button>
                                        <Button secondary onClick={() => onDelete(intern)}>Delete</Button>
                                    </td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </div>
        </main>
    );
};

export default Main 
