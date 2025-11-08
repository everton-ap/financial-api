import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { AssetEntity } from '../../assets/entities/asset.entity';
import { AccountEntity } from '../../accounts/entities/account.entity';
import { TransactionType } from '../../../common/enums';

@Entity('transactions')
export class TransactionEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'enum', enum: TransactionType })
    type: TransactionType;

    @ManyToOne(() => AssetEntity, (a) => a.transactions, { nullable: true })
    asset?: AssetEntity;

    @ManyToOne(() => AccountEntity, (a) => a.transactions, { nullable: true })
    account?: AccountEntity;

    @Column({ type: 'decimal', precision: 18, scale: 6, nullable: true })
    quantity?: string;

    @Column({ type: 'decimal', precision: 18, scale: 6, nullable: true })
    price?: string;

    @Column({ type: 'decimal', precision: 18, scale: 2 })
    total: string;

    @CreateDateColumn()
    createdAt: Date;

    @Column({ nullable: true })
    notes?: string;
}
