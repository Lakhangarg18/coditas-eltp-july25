import Friend from "./components/Friend/Friend";
import styles from "./App.module.scss";

const App = () => {
  return (
    <div className={styles.FriendContainer}>
      <Friend />
      <Friend />
      <Friend />

      <div className={styles.Friend}>
        <h2>Tejas Nahar</h2>
        <span>0987654321</span>
      </div>
    </div>
  )
}
export default App;