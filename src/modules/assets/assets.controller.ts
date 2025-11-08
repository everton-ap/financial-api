import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import { AssetsService } from './assets.service';
import { CreateAssetDto } from './dto/create-asset.dto';

@Controller('assets')
export class AssetsController {
    constructor(private readonly svc: AssetsService) {}

    @Post()
    create(@Body() dto: CreateAssetDto) {
        return this.svc.create(dto);
    }

    @Get()
    list() {
        return this.svc.findAll();
    }

    @Get(':id')
    get(@Param('id') id: string) {
        return this.svc.findOne(id);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.svc.remove(id);
    }
}
