import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product, ProductDocument } from './product.schema';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

import { BrandService } from '../Brand/brand.service';
import { CategoryService } from '../Category/category.service';

@Injectable()
export class ProductService {
  constructor(
    @InjectModel(Product.name) private productModel: Model<ProductDocument>,
    private brandService: BrandService,
    private categoryService: CategoryService,
  ) {}

  async create(dto: CreateProductDto) {
    // Save product
    const created = await this.productModel.create(dto);

    // Ensure brand/category exist (auto-create)
    await this.brandService.createIfNotExists(dto.brand);
    await this.categoryService.createIfNotExists(dto.category, dto.subCategory);

    return created;
  }

  async findAll() {
    return this.productModel.find().exec();
  }

  async findOne(id: string) {
    const p = await this.productModel.findById(id).exec();
    if (!p) throw new NotFoundException('Product not found');
    return p;
  }

  async update(id: string, dto: UpdateProductDto) {
    const updated = await this.productModel.findByIdAndUpdate(id, dto, { new: true }).exec();
    if (!updated) throw new NotFoundException('Product not found');

    // If brand or category changed, ensure they exist
    if (dto.brand) await this.brandService.createIfNotExists(dto.brand);
    if (dto.category) await this.categoryService.createIfNotExists(dto.category, dto.subCategory);

    return updated;
  }

  async remove(id: string) {
    const deleted = await this.productModel.findByIdAndDelete(id).exec();
    if (!deleted) throw new NotFoundException('Product not found');
    return deleted;
  }
}
