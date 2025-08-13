import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './User';
import { Product } from './Product';

@Entity()
export class Review {
  @PrimaryGeneratedColumn()
  reviewId: number;

  @ManyToOne(() => User, user => user.userId)
  user: User;

  @ManyToOne(() => Product, product => product.productId)
  product: Product;

  @Column('text')
  content: string;

  @Column('int')
  rating: number;
}