import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { Admin, AdminDocument } from './admin.schema';
import { RegisterAdminDto } from './dto/register-admin.dto';

@Injectable()
export class AdminService {
  constructor(
    @InjectModel(Admin.name) private adminModel: Model<AdminDocument>,
  ) {}

  async register(dto: RegisterAdminDto): Promise<Admin> {
    // Check if admin already exists
    const existingAdmin = await this.adminModel.findOne({ username: dto.username });
    if (existingAdmin) {
      throw new ConflictException('Admin with this username already exists');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(dto.password, 10);

    // Create new admin
    const newAdmin = new this.adminModel({
      ...dto,
      password: hashedPassword,
    });

    return newAdmin.save();
  }

  async findByUsername(username: string): Promise<AdminDocument | null> {
    return this.adminModel.findOne({ username });
  }

  async findByUsernameOrEmail(usernameOrEmail: string): Promise<AdminDocument | null> {
    return this.adminModel.findOne({
      $or: [{ username: usernameOrEmail }, { email: usernameOrEmail }],
    });
  }

  async findById(id: string): Promise<AdminDocument | null> {
    return this.adminModel.findById(id);
  }
}
