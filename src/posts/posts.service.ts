import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Paginated } from 'src/common/types/pagination.type';
import { Repository } from 'typeorm';
import { CreatePostDto } from './dto/create-post.dto';
import { GetPostsDto } from './dto/get-posts.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { Post } from './entities/post.entity';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post)
    private postsRepository: Repository<Post>,
  ) {}

  getOne(id: string): Promise<Post | null> {
    return this.postsRepository.findOneBy({ id });
  }

  async getMany({ pagination }: GetPostsDto): Promise<Paginated<Post>> {
    const [posts, total] = await this.postsRepository.findAndCount({
      skip: (pagination.page - 1) * pagination.step,
      take: pagination.step,
      order: {
        createdAt: 'DESC',
      },
    });

    return {
      items: posts,
      total,
      ...pagination,
    };
  }

  async create(dto: CreatePostDto) {
    await this._validateTitle(dto.title);

    const post = this.postsRepository.create(dto);

    await this.postsRepository.save(post);
    return post;
  }

  async update(id: string, dto: UpdatePostDto): Promise<Post> {
    const candidate = await this.postsRepository.findOneBy({ id });

    if (!candidate) {
      throw new NotFoundException(`Can't get post for id: ${id}`);
    }

    if (dto.title) {
      await this._validateTitle(dto.title);
    }

    const updated = await this.postsRepository.save({ ...candidate, ...dto });

    return updated;
  }

  async remove(id: string): Promise<Post> {
    const candidate = await this.postsRepository.findOneBy({ id });

    if (!candidate) {
      throw new NotFoundException(`Can't get post for id: ${id}`);
    }

    await this.postsRepository.delete({ id });

    return candidate;
  }

  async _validateTitle(title: string): Promise<void> {
    const candiate = await this.postsRepository.findOneBy({ title });

    if (candiate) {
      throw new ConflictException(`Post with title "${title}" already exists`);
    }
  }
}
