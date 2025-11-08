import { IsEnum, IsOptional, IsUUID, IsNumberString, IsString } from 'class-validator';
import { TransactionType } from '../../../common/enums';

export class CreateTransactionDto {
    @IsEnum(TransactionType)
    type: TransactionType;

    @IsOptional()
    @IsUUID()
    assetId?: string;

    @IsOptional()
    @IsUUID()
    accountId?: string;

    @IsOptional()
    @IsNumberString()
    quantity?: string;

    @IsOptional()
    @IsNumberString()
    price?: string;

    @IsNumberString()
    total: string;

    @IsOptional()
    @IsString()
    notes?: string;
}
