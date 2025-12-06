import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { appConfig } from './app.config';
import { Post } from './posts/entities/post.entity';
import { PostsModule } from './posts/posts.module';
import { CacheModule } from './cache/cache.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig],
    }),
    TypeOrmModule.forRootAsync({
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get('postgres.host'),
        port: config.get('postgres.port'),
        username: config.get('postgres.user'),
        password: config.get('postgres.password'),
        database: config.get('postgres.database'),
        entities: [Post],
      }),
      inject: [ConfigService],
    }),
    PostsModule,
    CacheModule,
  ],
})
export class AppModule {}
