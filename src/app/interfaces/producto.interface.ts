// Define la estructura de un producto.
// Las interfaces son como contratos que garantizan que los datos tienen la forma esperada.
export interface Producto {
  nombre: string;
  artista: string;
  precio: number;
  imagen: string;
  calificacion: number;
  cantidad: number;
}

// Define la estructura del estado del carrito.
export interface CarritoState {
  items: Producto[];
  total: number;
}