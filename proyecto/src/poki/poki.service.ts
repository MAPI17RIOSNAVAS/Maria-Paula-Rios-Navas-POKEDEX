import { Injectable } from '@nestjs/common';
import { CreatePokiDto } from './dto/create-poki.dto';
import { UpdatePokiDto } from './dto/update-poki.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Poki } from './entities/poki.entity';
import { Model } from 'mongoose';

@Injectable()
export class PokiService {
  constructor(
    @InjectModel(Poki.name)
    private readonly pokimodel: Model<Poki>,
  ){}
  async seedDatabase(){
    const resp =await fetch('https://pokeapi.co/api/v2/pokemon?limit=100');
  const { results } = await resp.json();

  const pokemonsToInsert = results.map(({ name, url }) => {
      const segments = url.split('/');
      const no = +segments[segments.length - 2];
      return { name, no };
    });
    return await this.pokimodel.insertMany(pokemonsToInsert);
  }
  
  async create(createPokiDto: CreatePokiDto) {
    return await this.pokimodel.create(createPokiDto);
  }

    async findAll() {
    return await this.pokimodel.find();
  }

  async findOne(id: string) {
    return await this.pokimodel.findById(id);
  }

  async update(id: string, updatePokiDto: any) {
    return await this.pokimodel.findByIdAndUpdate(id, updatePokiDto, { new: true });
  }

  async remove(id: string) {
    return await this.pokimodel.findByIdAndDelete(id);
  }
}
