import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { TransactionEntity } from '../../transactions/entities/transaction.entity';
import { HoldingEntity } from '../../holdings/entities/holding.entity';


@Entity('accounts')
export class AccountEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;

    @Column({ nullable: true })
    bank?: string;

    @Column({ type: 'decimal', precision: 18, scale: 2, default: 0 })
    balance: string;

    @OneToMany(() => TransactionEntity, (t) => t.account)
    transactions: TransactionEntity[];

    @OneToMany(() => HoldingEntity, (h) => h.account)
    holdings: HoldingEntity[];
}
