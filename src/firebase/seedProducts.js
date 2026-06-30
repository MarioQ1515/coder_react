/**
 * Script para poblar Firestore con productos del restaurante.
 * Llamar seedProducts() una sola vez (p.ej. desde un botón temporal en App.jsx).
 */

import { collection, addDoc } from 'firebase/firestore'
import { db } from './config'

const products = [
  // PIZZAS
  {
    name: 'Pizza Margarita',
    price: 3200,
    category: 'pizzas',
    stock: 15,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500',
    description: 'Clásica pizza con salsa de tomate, mozzarella fresca y albahaca. Masa artesanal.',
  },
  {
    name: 'Pizza Napolitana',
    price: 3800,
    category: 'pizzas',
    stock: 12,
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=500',
    description: 'Tomate, mozzarella, rodajas de tomate fresco, ajo y orégano. Un clásico italiano.',
  },
  {
    name: 'Pizza Cuatro Quesos',
    price: 4200,
    category: 'pizzas',
    stock: 10,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500',
    description: 'Mozzarella, provolone, parmesano y gorgonzola. Para los amantes del queso.',
  },
  // HAMBURGUESAS
  {
    name: 'Burger Clásica',
    price: 2800,
    category: 'hamburguesas',
    stock: 20,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500',
    description: 'Medallón de carne 200g, lechuga, tomate, cebolla y salsa especial. Pan brioche.',
  },
  {
    name: 'BBQ Bacon Burger',
    price: 3500,
    category: 'hamburguesas',
    stock: 18,
    image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=500',
    description: 'Doble medallón, panceta crocante, cheddar fundido y salsa BBQ ahumada.',
  },
  {
    name: 'Veggie Burger',
    price: 2600,
    category: 'hamburguesas',
    stock: 8,
    image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=500',
    description: 'Medallón de garbanzo y vegetales, aguacate, rúcula y aderezo de limón.',
  },
  // SUSHI
  {
    name: 'Roll California (8 pzs)',
    price: 3400,
    category: 'sushi',
    stock: 10,
    image: 'https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=500',
    description: 'Cangrejo, palta, pepino y semillas de sésamo. Clásico y refrescante.',
  },
  {
    name: 'Spicy Tuna Roll (8 pzs)',
    price: 4100,
    category: 'sushi',
    stock: 8,
    image: 'https://images.unsplash.com/photo-1617196034296-1f527b966591?w=500',
    description: 'Atún fresco, mayonesa picante, pepino y cebollita verde. Intenso y sabroso.',
  },
  {
    name: 'Combinado Niguiri x10',
    price: 5200,
    category: 'sushi',
    stock: 6,
    image: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=500',
    description: 'Selección de 10 niguiris: salmón, atún, langostino y huevo. Servido con jengibre.',
  },
  // POSTRES
  {
    name: 'Volcán de Chocolate',
    price: 1800,
    category: 'postres',
    stock: 12,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500',
    description: 'Bizcochuelo tibio con corazón de chocolate fundido. Acompañado de helado de vainilla.',
  },
  {
    name: 'Tiramisú',
    price: 1600,
    category: 'postres',
    stock: 10,
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500',
    description: 'Receta italiana original con mascarpone, café y bizcochos savoiardi. Irresistible.',
  },
  {
    name: 'Cheesecake de Frutos Rojos',
    price: 1700,
    category: 'postres',
    stock: 9,
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500',
    description: 'Base de galletitas, crema de queso y coulis de frutos rojos frescos.',
  },
]

export const seedProducts = async () => {
  const col = collection(db, 'products')
  for (const product of products) {
    await addDoc(col, product)
    console.log(`✅ Agregado: ${product.name}`)
  }
  console.log('🎉 Seed completado — 12 productos cargados')
}
