import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Cart, CartDocument } from './cart.schema';
import { CreateCartDto } from './dto/create-cart.dto';
import { UpdateCartDto } from './dto/update-cart.dto';
import { Product, ProductDocument } from '../Product/product.schema';
import { InjectModel as InjectM } from '@nestjs/mongoose';

@Injectable()
export class CartService {
  constructor(
    @InjectModel(Cart.name) private cartModel: Model<CartDocument>,
    @InjectM(Product.name) private productModel: Model<ProductDocument>,
  ) {}

  private async prepareItems(productsInput: { productId: string; quantity: number }[]) {
    const items: { product: Types.ObjectId; quantity: number; price: number }[] = [];
    let total = 0;
    for (const it of productsInput) {
      const product = await this.productModel.findById(it.productId).exec();
      if (!product) throw new NotFoundException(`Product not found: ${it.productId}`);
      const price = product.price;
      items.push({
        product: new Types.ObjectId(it.productId),
        quantity: it.quantity,
        price,
      });
      total += price * it.quantity;
    }
    return { items, total };
  }

  async create(dto: CreateCartDto) {
    const { items, total } = await this.prepareItems(dto.products);
    const created = await this.cartModel.create({
      userId: dto.userId,
      products: items,
      totalAmount: total,
    });
    return created;
  }

  async findAll() {
    return this.cartModel.find().populate('products.product').exec();
  }

  async findOne(id: string) {
    const c = await this.cartModel.findById(id).populate('products.product').exec();
    if (!c) throw new NotFoundException('Cart not found');
    return c;
  }

  async findByUserId(userId: string) {
    return this.cartModel.findOne({ userId }).populate('products.product').exec();
  }

  async update(id: string, dto: UpdateCartDto) {
    const cart = await this.cartModel.findById(id).exec();
    if (!cart) throw new NotFoundException('Cart not found');

    if (dto.products) {
      const { items, total } = await this.prepareItems(dto.products);
      cart.products = items;
      cart.totalAmount = total;
    }

    await cart.save();
    return this.cartModel.findById(id).populate('products.product').exec();
  }

  async remove(id: string) {
    const del = await this.cartModel.findByIdAndDelete(id).exec();
    if (!del) throw new NotFoundException('Cart not found');
    return del;
  }
}
