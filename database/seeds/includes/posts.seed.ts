import { Repository } from 'typeorm';
import { Post } from '../../../src/posts/entities/post.entity';

const posts: Post[] = [
  {
    id: '56a5b766-4dc1-4d5d-8108-631bb1dac0ac',
    title: 'The Secrets of Mirkwood: What Lurks Beneath the Trees?',
    description:
      'A deep dive into the dark and enchanted forest of Mirkwood — its history, magic, and role in Middle-earth.',
    createdAt: new Date('2025-08-04T12:00:00.679Z'),
    updatedAt: new Date('2025-08-04T12:00:00.679Z'),
  },
  {
    id: '160edffb-df82-43c6-8fc5-35634b588b92',
    title: 'Gandalf the Grey vs. Gandalf the White: What Really Changed?',
    description:
      'An exploration of Gandalf’s transformation after facing the Balrog, and how his powers and purpose evolved.',
    createdAt: new Date('2025-08-04T12:00:00.679Z'),
    updatedAt: new Date('2025-08-04T12:00:00.679Z'),
  },
  {
    id: 'ba2c34fd-af70-480e-9870-778e1f979364',
    title: '10 Lesser-Known Artifacts of Middle-earth',
    description:
      'Beyond the One Ring — a look at magical relics and legendary items that shaped the fate of the Free Peoples.',
    createdAt: new Date('2025-08-04T12:00:00.679Z'),
    updatedAt: new Date('2025-08-04T12:00:00.679Z'),
  },
  {
    id: '510cb957-dd8f-4682-abc5-fe44df9babce',
    title: 'Hobbits: Unlikely Heroes or Secret Powerhouses?',
    description:
      'Why did Tolkien choose hobbits as the bearers of such heavy burdens? Discover the hidden strength of the Shire folk.',
    createdAt: new Date('2025-08-04T12:00:00.679Z'),
    updatedAt: new Date('2025-08-04T12:00:00.679Z'),
  },
  {
    id: '07e73843-8e38-4091-ae25-0902dedb8b6b',
    title: 'The Shire: A Simple Life or a Sheltered World?',
    description:
      'Exploring the idyllic hobbit lifestyle — what we can learn from their peaceful, pipe-smoking, beer-loving culture.',
    createdAt: new Date('2025-08-04T12:00:00.679Z'),
    updatedAt: new Date('2025-08-04T12:00:00.679Z'),
  },
];

export const seedPosts = async (repository: Repository<Post>) => {
  await repository.insert(posts);
};
