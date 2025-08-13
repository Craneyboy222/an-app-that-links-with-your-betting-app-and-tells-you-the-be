import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { User } from './User';

@Entity()
export class Notification {
  @PrimaryGeneratedColumn()
  notificationId: number;

  @ManyToOne(() => User, user => user.userId)
  user: User;

  @Column('text')
  message: string;

  @Column('boolean', { default: false })
  read: boolean;

  @CreateDateColumn()
  createdAt: Date;
}