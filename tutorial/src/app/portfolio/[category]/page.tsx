import React from 'react';
import styles from './page.module.css';
import Button from '@/components/Button/Button';
import Image from 'next/image';

type Props = {
  params: Promise<{ category: string }>;
};

const Category = async ({ params }: Props) => {
  const { category } = await params;

  return (
    <div className={styles.container}>
      <h1 className={styles.catTitle}>{category}</h1>
      <div className={styles.item}>
        <div className={styles.content}>
          <h2 className={styles.title}>Test</h2>
          <p className={styles.desc}>Desc</p>
          <Button text="See More" url="#" />
        </div>
        <div className={styles.imgContainer}>
          <Image
            className={styles.img}
            fill={true}
            src="/websites.jpg"
            alt=""
          />
        </div>
      </div>
    </div>
  );
};

export default Category;
