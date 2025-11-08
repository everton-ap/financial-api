import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AssetEntity } from './entities/asset.entity';
import { CreateAssetDto } from './dto/create-asset.dto';

@Injectable()
export class AssetsService {
    constructor(@InjectRepository(AssetEntity) private repo: Repository<AssetEntity>) {}

    create(dto: CreateAssetDto) {
        const entity = this.repo.create(dto as any);
        return this.repo.save(entity);
    }

    findAll() {
        return this.repo.find();
    }

    findOne(id: string) {
        return this.repo.findOneBy({ id });
    }

    async remove(id: string) {
        await this.repo.delete(id);
        return { deleted: true };
    }
}
