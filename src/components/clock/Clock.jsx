import { useState, useEffect } from "react";
import styles from "./Clock.module.css";

const Clock = () => {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className={styles.clockContainer}>
      <h2 className={styles.title}> Relógio </h2>
      <h1 className={styles.time}>{time}</h1>
    </div>
  );
};

export default Clock;
