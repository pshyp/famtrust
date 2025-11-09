'use client'

import { useState, useMemo } from 'react';
import styles from './page.module.css';
import Confetti from 'react-confetti';
import { useWindowSize } from 'react-use';

const family = ["Allan", "Kevin", "Peter", "Mum"];
const initialTotal = 39065;

export default function Home() {
  const [transactions, setTransactions] = useState([]);
  const [amount, setAmount] = useState(1500);
  const [showConfetti, setShowConfetti] = useState(false);
  const { width, height } = useWindowSize();

  const contributions = useMemo(() => {
    const individualContributions = {
      Allan: 0,
      Kevin: 0,
      Peter: 0,
      Mum: 0,
    };
    transactions.forEach(transaction => {
      individualContributions[transaction.name] += transaction.amount;
    });
    return individualContributions;
  }, [transactions]);

  const totalContributions = useMemo(() => {
    return initialTotal + transactions.reduce((acc, curr) => acc + curr.amount, 0);
  }, [transactions]);

  const handleAddContribution = (name) => {
    const newTransaction = { name, amount: Number(amount), id: Date.now() };
    setTransactions(prev => [...prev, newTransaction]);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 5000);
  };

  const handleUndo = () => {
    setTransactions(prev => prev.slice(0, -1));
  };

  return (
    <main className={styles.main}>
      {showConfetti && <Confetti width={width} height={height} />}
      <div className={styles.container}>
        <h1 className={styles.title}>Family Trust</h1>

        <div className={styles.sliderContainer}>
          <label htmlFor="amount" className={styles.sliderLabel}>Contribution Amount: Ksh{amount}</label>
          <input
            type="range"
            id="amount"
            min="1000"
            max="10000"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className={styles.slider}
          />
        </div>

        <div className={styles.totalContainer}>
          <h2 className={styles.totalTitle}>Total Contributions</h2>
          <p className={styles.totalAmount}>Ksh{totalContributions}</p>
          <button onClick={handleUndo} className={`${styles.button} ${styles.undoButton} ${styles.globalUndoButton}`} disabled={transactions.length === 0}>
            Undo Last Contribution
          </button>
        </div>

        <div className={styles.familyGrid}>
          {family.map(name => (
            <div key={name} className={styles.card}>
              <h3 className={styles.name}>{name}</h3>
              <p className={styles.contribution}>Ksh{contributions[name]}</p>
              <div className={styles.buttonContainer}>
                <button onClick={() => handleAddContribution(name)} className={styles.button}>
                  Add Contribution
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
