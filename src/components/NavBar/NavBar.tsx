import { useEffect, useState } from 'react';
import styles from './Navbar.module.css'
import { HashLink } from 'react-router-hash-link';
import { Link } from 'react-router-dom';
import { FaMoon } from 'react-icons/fa';
import { IoSunnyOutline } from "react-icons/io5";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoClose } from "react-icons/io5";


const Navbar = () => {

  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  const [isMenuOpen , setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.setAttribute('data-theme', 'dark')
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme')
      localStorage.setItem('theme', 'light');
    }
  },  [isDarkMode]);


const handleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
}


  const toggleDarkmode = () => {
    setIsDarkMode(!isDarkMode);
  }

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className={`${styles.navbar} flex-container`}>
      <div className={styles.hamburger__container} onClick={handleMenu}>
        {
         isMenuOpen ? 
          <IoClose className={styles.hamburger} size={34}/>
         :
          <GiHamburgerMenu className={styles.hamburger} size={34}/>
        }
      </div>
      <div className={styles.logo}>
        <img src="/MAELogo.png" alt="" />
      </div>
      <div className={`${styles.links__container} flex-container` + (isMenuOpen ? ` ${styles.open}` : '')}>
        <HashLink to='/#about' className={styles.link} onClick={closeMenu}>
          Sobre mi
        </HashLink>
        <HashLink to='/#projects' className={styles.link} onClick={closeMenu}>
          Proyectos
        </HashLink>
        <HashLink to='/#skills' className={styles.link} onClick={closeMenu}>
          Habilidades
        </HashLink>
        <HashLink to='/#certifications' className={styles.link} onClick={closeMenu}>
          Educación
        </HashLink>
        <HashLink to='/#contact' className={styles.link} onClick={closeMenu}>
          Contacto
        </HashLink>
        <Link to='/blog' className={styles.link} onClick={closeMenu}>
          Blog
        </Link>
      </div>    
      <div className={styles.toggles}>
        <input
          type="checkbox"
          id="theme-toggle"
          className={styles.theme_checkbox}
          checked={isDarkMode}
          onChange={toggleDarkmode}
          />
        <label htmlFor="theme-toggle" className={styles.theme_label}>
          <IoSunnyOutline className={styles.icon_sun} color="#ffffff" />
          <FaMoon className={styles.icon_moon} color="#eadd6a" />
          <div className={styles.ball}></div> 
        </label>
      </div>
  </nav>
  )
}

export default Navbar;