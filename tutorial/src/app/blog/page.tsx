import Link from 'next/link';
import styles from './page.module.css';
import Image from 'next/image';

export type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

const getData = async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts');

  if (!res.ok) {
    throw new Error('Error fetching data');
  }

  return res.json();
};

async function Blog() {
  const posts: Post[] = await getData();
  console.log(posts[0].body);

  return (
    <div className={styles.container}>
      {posts.map((post) => (
        <Link
          key={post.id}
          href={`/blog/${post.id}`}
          className={styles.postContainer}
        >
          <div className={styles.imgContainer}>
            <Image
              src="/illustration.png"
              alt="img"
              width={400}
              height={250}
              className={styles.image}
            />
          </div>
          <div className={styles.content}>
            <h1 className={styles.title}>{post.title}</h1>
            <p className={styles.desc}>{post.body}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default Blog;
