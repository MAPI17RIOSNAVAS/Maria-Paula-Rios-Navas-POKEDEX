import { Module } from '@nestjs/common';
import { PokiService } from './poki.service';
import { PokiController } from './poki.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Poki, PokiSchema } from './entities/poki.entity';

@Module({
  controllers: [PokiController],
  providers: [PokiService],
  imports:[
    MongooseModule.forFeature([
      {
        name: Poki.name,
        schema: PokiSchema
      }
    ])
  ]
})
export class PokiModule {}
