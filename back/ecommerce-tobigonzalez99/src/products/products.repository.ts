import { Injectable } from '@nestjs/common';

export interface IProducts {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: boolean;
  imgUrl: string;
}

@Injectable()
export class productsRepository {
  products: IProducts[] = [
    {
      id: 1,
      name: 'Auriculares Bluetooth',
      description:
        'Auriculares inalámbricos con cancelación de ruido y batería de larga duración.',
      price: 59.99,
      stock: true,
      imgUrl: 'https://example.com/images/auriculares.jpg',
    },
    {
      id: 2,
      name: 'Teclado Mecánico',
      description:
        'Teclado retroiluminado con switches azules y diseño compacto.',
      price: 89.99,
      stock: true,
      imgUrl: 'https://example.com/images/teclado.jpg',
    },
    {
      id: 3,
      name: 'Monitor 4K',
      description: 'Monitor de 27 pulgadas con resolución 4K y soporte HDR.',
      price: 329.99,
      stock: false,
      imgUrl: 'https://example.com/images/monitor.jpg',
    },
    {
      id: 4,
      name: 'Mouse Gamer',
      description:
        'Mouse óptico con sensor de alta precisión y luces RGB personalizables.',
      price: 39.99,
      stock: true,
      imgUrl: 'https://example.com/images/mouse.jpg',
    },
    {
      id: 5,
      name: 'Silla Ergonómica',
      description: 'Silla de oficina ergonómica con soporte lumbar ajustable.',
      price: 199.99,
      stock: false,
      imgUrl: 'https://example.com/images/silla.jpg',
    },
  ];
  getProducts(): IProducts[] {
    return this.products;
  }
}
