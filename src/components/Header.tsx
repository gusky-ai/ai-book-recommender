import { BookOpen } from 'lucide-react';
import styles from './Header.module.css';

export default function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <nav className={`glass-panel ${styles.nav}`}>
                    <div className={styles.logo}>
                        <BookOpen className={styles.logoIcon} />
                        <span className={`text-gradient ${styles.logoText}`}>
                            AI Librarian
                        </span>
                    </div>
                    <div className={styles.tagline}>
                        あなたの心に寄り添う一冊を
                    </div>
                </nav>
            </div>
        </header>
    );
}
