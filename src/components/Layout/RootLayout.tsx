import { Outlet } from "react-router-dom";
import Navbar from "../NavBar/NavBar"
import styles from './RootLayout.module.css';

const RootLayout = () => {

  return (
    <>
      <header className={styles.header}>
        <Navbar />
      </header>
      <main>
        <Outlet />
      </main>
    </>
  )

}

export default RootLayout;