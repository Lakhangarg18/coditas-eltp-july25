import styles from "./Main.module.scss";

const Main = () => {
    return (
        <main className={styles.Main}>
            <div>
                <h2>Education</h2>
            </div>

            <div>
                <h2>Work History</h2>
            </div>

            <div className={styles.details}>
                <div>
                    <h2>Certification</h2>
                </div>
                <div>
                    <h2>Tech Stack</h2>
                </div>
            </div>
        </main>
    )
}

export default Main;