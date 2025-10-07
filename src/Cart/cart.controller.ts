import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags,ApiBody, ApiOperation, ApiResponse, ApiParam, ApiBearerAuth } from '@nestjs/swagger';
import { CartService } from './cart.service';
import { CreateCartDto } from './dto/create-cart.dto';
import { UpdateCartDto } from './dto/update-cart.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('carts')
@Controller('carts')
@UseGuards(JwtAuthGuard)
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new cart' })
  @ApiBody({description:'Cart Creation playload',
      schema:{type:'object',
      properties:{
      userId:{type:'string'},
      products:{type:'array',items:{type:'object',properties:{product:{type:'string'},quantity:{type:'number'},price:{type:'number'}}},required:['product','quantity']},
      totalAmount:{type:'number'}}}})
  @ApiResponse({ status: 201, description: 'Cart created successfully' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  createCart(@Body() createCartDto: CreateCartDto) {
    return this.cartService.create(createCartDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all carts' })
  @ApiResponse({ status: 200, description: 'List of all carts' })
  getAllCarts() {
    return this.cartService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a cart by ID' })
  @ApiParam({ name: 'id', description: 'Cart ID' })
  @ApiResponse({ status: 200, description: 'Cart found' })
  @ApiResponse({ status: 404, description: 'Cart not found' })
  getCartById(@Param('id') id: string) {
    return this.cartService.findOne(id);
  }

  @Get('/user/:userId')
  @ApiOperation({ summary: 'Get cart by user ID' })
  @ApiParam({ name: 'userId', description: 'User ID' })
  @ApiResponse({ status: 200, description: 'Cart found for user' })
  @ApiResponse({ status: 404, description: 'Cart not found for user' })
  getCartByUser(@Param('userId') userId: string) {
    return this.cartService.findByUserId(userId);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a cart' })
   @ApiBody({description:'Cart Creation playload',
      schema:{type:'object',
      properties:{
      userId:{type:'string'},
      products:{type:'array',items:{type:'object',properties:{product:{type:'string'},quantity:{type:'number'},price:{type:'number'}}},required:['product','quantity']},
      totalAmount:{type:'number'}}}})
  @ApiParam({ name: 'id', description: 'Cart ID' })
  @ApiResponse({ status: 200, description: 'Cart updated successfully' })
  @ApiResponse({ status: 404, description: 'Cart not found' })
  updateCart(@Param('id') id: string, @Body() updateCartDto: UpdateCartDto) {
    return this.cartService.update(id, updateCartDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a cart' })
  @ApiParam({ name: 'id', description: 'Cart ID' })
  @ApiResponse({ status: 200, description: 'Cart deleted successfully' })
  @ApiResponse({ status: 404, description: 'Cart not found' })
  deleteCart(@Param('id') id: string) {
    return this.cartService.remove(id);
  }
}
