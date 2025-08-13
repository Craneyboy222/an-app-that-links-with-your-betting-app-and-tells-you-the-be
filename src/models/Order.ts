import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { User } from './User';
import { Product } from './Product';

@Entity()
export class Order {
  @PrimaryGeneratedColumn()
  orderId: number;

  @ManyToOne(() => User, user => user.userId)
  user: User;

  @ManyToOne(() => Product, product => product.productId)
  product: Product;

  @Column('int')
  quantity: number;

  @CreateDateColumn()
  orderDate: Date;
}