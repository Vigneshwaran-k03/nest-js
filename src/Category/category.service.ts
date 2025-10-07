import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Category, CategoryDocument } from './category.schema';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoryService {
  constructor(@InjectModel(Category.name) private categoryModel: Model<CategoryDocument>) {}

  async create(dto: CreateCategoryDto) {
    return this.categoryModel.create(dto);
  }

  async findAll() {
    return this.categoryModel.find().exec();
  }

  async findOne(id: string) {
    const c = await this.categoryModel.findById(id).exec();
    if (!c) throw new NotFoundException('Category not found');
    return c;
  }

  async update(id: string, dto: UpdateCategoryDto) {
    const updated = await this.categoryModel.findByIdAndUpdate(id, dto, { new: true }).exec();
    if (!updated) throw new NotFoundException('Category not found');
    return updated;
  }

  async remove(id: string) {
    const deleted = await this.categoryModel.findByIdAndDelete(id).exec();
    if (!deleted) throw new NotFoundException('Category not found');
    return deleted;
  }

  // helper used by ProductService:
  async createIfNotExists(categoryName: string, subCategory?: string, description?: string) {
    let q: any = { categoryName };
    if (subCategory) q.subCategory = subCategory;
    let c = await this.categoryModel.findOne(q).exec();
    if (!c) {
      c = await this.categoryModel.create({ categoryName, subCategory, description });
    }
    return c;
  }
}
