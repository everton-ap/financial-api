import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { AssetEntity } from '../../assets/entities/asset.entity';
import { AccountEntity } from '../../accounts/entities/account.entity';

@Entity('holdings')
export class HoldingEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ManyToOne(() => AssetEntity, (a) => a.holdings)
    asset: AssetEntity;


    @ManyToOne(() => AccountEntity, (a) => a.holdings, { nullable: true })
    account?: AccountEntity;


    @Column({ type: 'decimal', precision: 18, scale: 6, default: 0 })
    quantity: string;


    @Column({ type: 'decimal', precision: 18, scale: 6, default: 0 })
    avgPrice: string;
}
