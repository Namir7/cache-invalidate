import 'dotenv/config';

import { DataSource } from 'typeorm';
import { Post } from '../src/posts/entities/post.entity';

export default new DataSource({
  type: 'postgres',
  host: process.env.POSTGRES_HOST || '127.0.0.1',
  port: parseInt(process.env.POSTGRES_PORT!) || 5432,
  username: process.env.POSTGRES_USER || 'blog',
  password: process.env.POSTGRES_PASSWORD || 'blog1234',
  database: process.env.POSTGRES_DATABASE || 'blog',
  entities: [Post],
  migrations: ['**/migrations/*.js'],
});
