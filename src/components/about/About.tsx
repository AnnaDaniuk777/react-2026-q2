import { Link } from 'react-router-dom';
import styles from './About.module.scss';

function About() {
  return (
    <div className={styles.about}>
      <Link to="/" className={styles.backLink}>
        Back to Home
      </Link>
      
      <h2>About PokeApp</h2>
      
      <div className={styles.content}>
        <p>This application allows you to search and explore Pokemon from the PokeAPI.</p>
        
        <h3>Author</h3>
        <p>
          Created by{' '}
          <a 
            href="https://github.com/AnnaDaniuk777" 
            target="_blank" 
            rel="noopener noreferrer"
            className={styles.externalLink}
          >
            Anna Daniuk
          </a>
        </p>
        
        <h3>Course</h3>
        <p>
          <a 
            href="https://rs.school/courses/reactjs" 
            target="_blank" 
            rel="noopener noreferrer"
            className={styles.externalLink}
          >
            RS School React Course
          </a>
        </p>
        
        <h3>Technologies</h3>
        <ul>
          <li>React with Hooks</li>
          <li>React Router</li>
          <li>TypeScript</li>
          <li>SCSS Modules</li>
        </ul>
      </div>
    </div>
  );
}

export default About;