import Image from 'next/image';
import styles from './footer.module.css';

export const Footer = () => {
  return (
    <div className={styles.container}>
      <div>©2023 Lamamia. All rights reserved.</div>
      <div className={styles.social}>
        <Image
          src="/3.png"
          width={15}
          height={15}
          className={styles.icon}
          alt="Lama Dev"
        />
        <Image
          src="/1.png"
          width={15}
          height={15}
          className={styles.icon}
          alt="Lama Dev Facebook"
        />
        <Image
          src="/2.png"
          width={15}
          height={15}
          className={styles.icon}
          alt="Lama Dev"
        />
        <Image
          src="/4.png"
          width={15}
          height={15}
          className={styles.icon}
          alt="Lama Dev"
        />
      </div>
    </div>
  );
};
