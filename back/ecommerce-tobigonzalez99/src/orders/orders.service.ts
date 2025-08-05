import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Products } from 'src/products/entities/product.entity';
import { Users } from 'src/users/entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Orders } from './entities/order.entity';
import { OrderDetails } from './entities/orderDetails.entity';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Users)
    private readonly usersRepository: Repository<Users>,
    @InjectRepository(Orders)
    private readonly ordersRepository: Repository<Orders>,
    @InjectRepository(Products)
    private readonly productsRepository: Repository<Products>,
    @InjectRepository(OrderDetails)
    private readonly orderDetailsRepository: Repository<OrderDetails>,
  ) {}
  async create(userId: string, products: Partial<Products[]>) {
    const user: Users | null = await this.usersRepository.findOneBy({
      id: userId,
    });
    if (!user) throw new NotFoundException('El usuario no existe');
    const order = new Orders();
    order.user = user;
    order.date = new Date();
    const newOrder = await this.ordersRepository.save(order);
    let total = 0;
    const productsArray: Products[] = await Promise.all(
      products.map(async (element) => {
        const product: Products | null =
          await this.productsRepository.findOneBy({
            id: element?.id,
          });
        if (!product) {
          throw new NotFoundException('No hay producto');
        }
        total += Number(product.price);
        if (product.stock <= 0) {
          throw new BadRequestException(`Producto ${product.name} sin stock`);
        }
        await this.productsRepository.update(
          { id: element?.id },
          { stock: product.stock - 1 },
        );
        return product;
      }),
    );
    const orderDetail = new OrderDetails();
    orderDetail.order = newOrder;
    orderDetail.price = Number(total.toFixed(2));
    orderDetail.products = productsArray;
    await this.orderDetailsRepository.save(orderDetail);
    return await this.ordersRepository.find({
      where: { id: newOrder.id },
      relations: ['orderDetails'],
    });
  }
  async getOrder(id: string) {
    const order: Orders | null = await this.ordersRepository.findOne({
      where: { id },
      relations: ['orderDetails', 'orderDetails.products'],
    });
    if (!order) throw new NotFoundException('Orden no encontrada');
    return order;
  }
}
