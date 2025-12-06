import dataSource from '../data-source';
import { Post } from '../../src/posts/entities/post.entity';
import { seedPosts } from './includes/posts.seed';

const seed = async () => {
  await dataSource.initialize();

  /* -- */
  await seedPosts(dataSource.getRepository(Post));

  await dataSource.destroy();
};

seed();
