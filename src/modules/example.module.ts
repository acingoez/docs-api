import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import ExamplesController from '@/controllers';
import Example from '@/entities';
import ExampleService from '@/services';

@Module({
  imports: [TypeOrmModule.forFeature([Example])],
  controllers: [ExamplesController],
  providers: [ExampleService],
})
export default class ExampleModule {}
