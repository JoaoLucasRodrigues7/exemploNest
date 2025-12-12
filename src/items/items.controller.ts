import { Controller, Get, Query } from '@nestjs/common';
import { ItemsService } from './items.service';
import { SearchDto } from './dto/search.dto';

@Controller('items')
export class ItemsController {
  constructor(
    private readonly itemService: ItemsService
  ) {}

  @Get()
  async search(@Query() params: SearchDto) {
    return await this.itemService.searchItemsOnDB(params)
  }
}
