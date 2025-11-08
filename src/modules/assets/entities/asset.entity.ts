import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { HoldingEntity } from '../../holdings/entities/holding.entity';
import { TransactionEntity } from '../../transactions/entities/transaction.entity';
import { AssetType } from '../../../common/enums';

@Entity('assets')
export class AssetEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ unique: true })
    ticker: string;

    @Column()
    name: string;

    @Column({ type: 'enum', enum: AssetType })
    type: AssetType;

    @OneToMany(() => HoldingEntity, (h) => h.asset)
    holdings: HoldingEntity[];

    @OneToMany(() => TransactionEntity, (t) => t.asset)
    transactions: TransactionEntity[];
}
