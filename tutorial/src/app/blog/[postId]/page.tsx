import Image from 'next/image';
import styles from './page.module.css';
import type { Post } from '../page';
import { notFound } from 'next/navigation';

type Props = {
  params: Promise<{ postId: string }>;
};

const getPost = async (postId: string) => {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${postId}`
  );

  if (!res.ok) {
    notFound();
  }

  return res.json();
};

async function BlogPost({ params }: Props) {
  const { postId } = await params;
  const post: Post = await getPost(postId);

  return (
    <div className={styles.container}>
      <div className={styles.top}>
        <div className={styles.info}>
          <h1 className={styles.title}>{post.title}</h1>
          <p className={styles.desc}>{post.body}</p>
          <div className={styles.author}>
            <Image
              src="/illustration.png"
              alt="img"
              width={40}
              height={40}
              className={styles.avatar}
            />
            <span className={styles.username}>{post.userId}</span>
          </div>
        </div>
        <div className={styles.imgContainer}>
          <Image
            src="/illustration.png"
            alt="png"
            fill={true}
            className={styles.image}
          />
        </div>
      </div>
      <div className={styles.content}>
        <p className={styles.text}>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Neque illo
          cupiditate expedita libero praesentium tenetur quibusdam minima
          temporibus aliquid nesciunt quos repudiandae quas, deleniti explicabo
          suscipit architecto fugiat hic ipsam, distinctio odio! Neque
          reiciendis illo facilis ut? Ea esse aliquid saepe beatae mollitia
          facilis totam quis minus incidunt. Accusamus aliquid adipisci, maxime,
          illum molestiae facere explicabo distinctio nostrum repudiandae
          dignissimos dolor est tempora sint quis quam in magnam eius laborum
          corporis eligendi placeat! Natus ipsum quod, magnam rerum magni
          sapiente nihil. Pariatur porro aperiam libero nemo? Amet ducimus quasi
          quod perferendis velit, aliquam quas dicta ea voluptatem molestias
          commodi. Sapiente nobis debitis in delectus rerum incidunt? Maxime
          sunt unde facilis aperiam temporibus quis facere suscipit fugiat
          culpa. Aliquid recusandae cum eaque est ducimus consequuntur tenetur
          dolore omnis totam, temporibus expedita corrupti, nesciunt sunt
          incidunt! Cum ducimus cumque nobis placeat in ab omnis? Saepe, cumque
          nihil. Distinctio est, sunt commodi totam atque eos ea voluptatibus,
          porro sapiente molestias officia quae quia debitis? Doloremque id vel
          architecto nisi ea quaerat blanditiis adipisci, provident consequatur
          officiis fugit, quas molestiae optio animi perspiciatis officia
          laborum repellendus nobis labore aut? A obcaecati placeat atque
          aliquid ullam molestiae dolorem fuga necessitatibus doloremque ipsum
          ex aut voluptas accusamus delectus voluptates totam non, corporis
          debitis maxime? Harum eos, aliquam nam dolorum similique dicta maxime
          facere repellendus quidem, accusantium corrupti non, doloremque
          necessitatibus deleniti.
        </p>
      </div>
    </div>
  );
}

export default BlogPost;
