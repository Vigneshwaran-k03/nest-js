import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Brand, BrandDocument } from './brand.schema';
import { CreateBrandDto } from './dto/create-brand.dto';
import { UpdateBrandDto } from './dto/update-brand.dto';

@Injectable()
export class BrandService {
  constructor(@InjectModel(Brand.name) private brandModel: Model<BrandDocument>) {}

  async create(createDto: CreateBrandDto) {
    return this.brandModel.create(createDto);
  }

  async findAll() {
    return this.brandModel.find().exec();
  }

  async findOne(id: string) {
    const b = await this.brandModel.findById(id).exec();
    if (!b) throw new NotFoundException('Brand not found');
    return b;
  }

  async update(id: string, updateDto: UpdateBrandDto) {
    const updated = await this.brandModel.findByIdAndUpdate(id, updateDto, { new: true }).exec();
    if (!updated) throw new NotFoundException('Brand not found');
    return updated;
  }

  async remove(id: string) {
    const del = await this.brandModel.findByIdAndDelete(id).exec();
    if (!del) throw new NotFoundException('Brand not found');
    return del;
  }

  // used by ProductService:
  async createIfNotExists(brandName: string, description?: string) {
    let b = await this.brandModel.findOne({ brandName }).exec();
    if (!b) {
      b = await this.brandModel.create({ brandName, description });
    }
    return b;
  }
}
