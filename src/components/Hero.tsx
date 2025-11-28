'use client';

import { Sparkles } from 'lucide-react';
import styles from './Hero.module.css';

interface HeroProps {
    onStart: () => void;
}

export default function Hero({ onStart }: HeroProps) {
    return (
        <div className={styles.hero}>
            {/* Background Elements */}
            <div className={`${styles.blob} ${styles.blobPurple}`} />
            <div className={`${styles.blob} ${styles.blobBlue}`} />

            <div className={styles.content}>
                <div className={`glass-panel ${styles.badge}`}>
                    <Sparkles className={styles.badgeIcon} />
                    <span>AIによる性格・悩み診断選書</span>
                </div>

                <h1 className={styles.title}>
                    <span className={styles.titleBlock}>言葉にできない想いを</span>
                    <span className="text-gradient">一冊の本に託して</span>
                </h1>

                <p className={styles.description}>
                    あなたの性格、価値観、そして今抱えている悩み。
                    AIがそれらを深く理解し、今のあなたに最も必要な一冊を選び出します。
                </p>

                <div className={styles.buttonContainer}>
                    <button
                        onClick={onStart}
                        className={`btn-primary ${styles.button}`}
                    >
                        <span>診断を始める</span>
                        <Sparkles className={styles.buttonIcon} />
                    </button>
                </div>
            </div>
        </div>
    );
}
