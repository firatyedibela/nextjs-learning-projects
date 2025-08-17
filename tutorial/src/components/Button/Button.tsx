import Link from 'next/link';
import styles from './button.module.css';

type Props = {
  url: string;
  text: string;
};

const Button = ({ url, text }: Props) => {
  return (
    <Link href={url}>
      <button className={styles.container}>{text}</button>
    </Link>
  );
};

export default Button;
