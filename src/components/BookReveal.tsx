'use client';

import { useEffect, useState } from 'react';
import { Book, RefreshCw } from 'lucide-react';
import styles from './BookReveal.module.css';

interface BookData {
    title: string;
    author: string;
    description: string;
    reason: string;
    color: string;
}

interface BookRevealProps {
    book: BookData;
    onReset: () => void;
}

export default function BookReveal({ book, onReset }: BookRevealProps) {
    const [revealed, setRevealed] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setRevealed(true), 500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className={styles.container}>
            <div className={`${styles.wrapper} ${revealed ? styles.revealed : ''}`}>
                <div className={styles.header}>
                    <h2 className={styles.title}>あなたへの一冊</h2>
                    <div className={styles.divider} />
                </div>

                <div className={styles.grid}>
                    {/* Book Cover Representation */}
                    <div className={styles.bookContainer}>
                        <div
                            className={styles.bookCover}
                            style={{ background: `linear-gradient(135deg, ${book.color}, #000)` }}
                        >
                            <div className={styles.bookOverlay} />
                            <Book className={styles.bookIcon} />
                            <h3 className={styles.bookTitle}>{book.title}</h3>
                            <p className={styles.bookAuthor}>{book.author}</p>
                        </div>
                        {/* Shadow/Glow */}
                        <div className={styles.bookGlow} />
                    </div>

                    {/* Details */}
                    <div className={styles.details}>
                        <div className={`glass-panel ${styles.detailPanel}`}>
                            <h3 className={styles.detailTitle}>選書理由</h3>
                            <p className={styles.detailText}>
                                {book.reason}
                            </p>
                        </div>

                        <div className={`glass-panel ${styles.detailPanel}`}>
                            <h3 className={`${styles.detailTitle} ${styles.detailTitleWhite}`}>あらすじ</h3>
                            <p className={`${styles.detailText} ${styles.detailTextSmall}`}>
                                {book.description}
                            </p>
                        </div>

                        <button
                            onClick={onReset}
                            className={styles.resetButton}
                        >
                            <RefreshCw className={styles.resetIcon} />
                            もう一度診断する
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
