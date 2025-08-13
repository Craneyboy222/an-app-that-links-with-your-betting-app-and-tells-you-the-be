import { Entity, PrimaryGeneratedColumn, Column, ManyToMany, JoinTable } from 'typeorm';
import { Product } from './Product';

@Entity()
export class Category {
  @PrimaryGeneratedColumn()
  categoryId: number;

  @Column({ length: 255 })
  name: string;

  @ManyToMany(() => Product)
  @JoinTable()
  products: Product[];
}