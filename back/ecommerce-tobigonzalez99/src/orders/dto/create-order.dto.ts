import { ArrayNotEmpty, IsArray, IsNotEmpty } from 'class-validator';
import { Products } from 'src/products/entities/product.entity';

export class CreateOrderDto {
  /**
   * @description Esta propiedad debe ser el ID del usuario
   * @example userId
   */
  @IsNotEmpty()
  userId: string;
  /**
   * @description Esta propiedad debe ser un array de producto al cual pasamos el ID del producto
   * @example [{ productId }]
   */
  @IsArray()
  @ArrayNotEmpty()
  products: Partial<Products[]>;
}
