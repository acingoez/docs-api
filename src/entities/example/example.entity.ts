import { Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('examples')
export default class Example {
  @PrimaryGeneratedColumn('uuid')
  id: string;
}
