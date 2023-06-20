import { Controller, Logger, Patch } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@Controller('examples')
@ApiTags('Examples')
export default class ExamplesController {
  private readonly logger = new Logger(ExamplesController.name);

  @Patch()
  @ApiOperation({ summary: 'Example' })
  async update() {
    return {};
  }
}
