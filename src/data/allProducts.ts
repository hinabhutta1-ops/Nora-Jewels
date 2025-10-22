import { products } from './products';
import { productsExtended } from './productsExtended';
import { productsMore } from './productsMore';
import { productsFinal } from './productsFinal';

export const allProducts = [...products, ...productsExtended, ...productsMore, ...productsFinal];
