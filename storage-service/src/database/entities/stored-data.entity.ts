import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class StoredData {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  payload: string;

  @Column()
  createdAt: Date;
}
