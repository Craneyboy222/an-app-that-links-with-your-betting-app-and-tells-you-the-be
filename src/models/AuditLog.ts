import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity()
export class AuditLog {
  @PrimaryGeneratedColumn()
  logId: number;

  @Column({ length: 255 })
  action: string;

  @Column('jsonb')
  details: object;

  @CreateDateColumn()
  createdAt: Date;
}