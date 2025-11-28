'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import DiagnosisForm from '@/components/DiagnosisForm';
import BookReveal from '@/components/BookReveal';

// Mock Data
const BOOKS = [
  {
    title: "モモ",
    author: "ミヒャエル・エンデ",
    description: "時間どろぼうと、ぬすまれた時間を人間にとりかえしてくれた女の子のふしぎな物語。現代人が失ってしまった「時間」と「豊かさ」について問いかけます。",
    reason: "「忙しい」「時間がない」と感じているあなたへ。本当に大切なものは何か、モモが教えてくれるかもしれません。",
    color: "#e11d48" // Rose
  },
  {
    title: "星の王子さま",
    author: "サン=テグジュペリ",
    description: "砂漠に不時着した飛行士と、遠い星からやってきた王子さまの交流を描いた物語。「大切なものは目に見えない」というメッセージが心に響きます。",
    reason: "人間関係や孤独に悩むあなたへ。純粋な心を取り戻し、絆の意味を再確認できる一冊です。",
    color: "#fbbf24" // Amber
  },
  {
    title: "銀河鉄道の夜",
    author: "宮沢賢治",
    description: "孤独な少年ジョバンニが、友人カムパネルラと共に銀河鉄道の旅に出る物語。「本当の幸い」とは何かを問いかける名作。",
    reason: "「幸せとは何か」と自問しているあなたへ。美しくも切ない銀河の旅が、答えを探す手助けをしてくれるでしょう。",
    color: "#3b82f6" // Blue
  }
];

export default function Home() {
  const [mode, setMode] = useState<'hero' | 'diagnosis' | 'result'>('hero');
  const [resultBook, setResultBook] = useState(BOOKS[0]);

  const handleStart = () => {
    setMode('diagnosis');
  };

  const handleDiagnosisComplete = (data: any) => {
    // Simple mock logic: Select book based on input length or random
    // In a real app, this would call an API
    const index = Math.floor(Math.random() * BOOKS.length);
    setResultBook(BOOKS[index]);
    setMode('result');
  };

  const handleReset = () => {
    setMode('hero');
  };

  return (
    <main className="min-h-screen pb-20">
      <Header />

      {mode === 'hero' && (
        <Hero onStart={handleStart} />
      )}

      {mode === 'diagnosis' && (
        <DiagnosisForm onComplete={handleDiagnosisComplete} />
      )}

      {mode === 'result' && (
        <BookReveal book={resultBook} onReset={handleReset} />
      )}
    </main>
  );
}
