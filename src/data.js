export const products = [
  { id: 1, name: 'Café Americano', description: 'Café negro tradicional', price: 2.5, category: 'Bebidas Calientes', emoji: '☕' },
  { id: 2, name: 'Café Latte', description: 'Espresso con leche vaporizada', price: 3.5, category: 'Bebidas Calientes', emoji: '☕' },
  { id: 3, name: 'Cappuccino', description: 'Espresso con leche y espuma', price: 3.75, category: 'Bebidas Calientes', emoji: '☕' },
  { id: 4, name: 'Té Verde', description: 'Infusión de té verde', price: 2, category: 'Bebidas Calientes', emoji: '🍵' },
  { id: 5, name: 'Frappé de Chocolate', description: 'Bebida fría con chocolate', price: 4.5, category: 'Bebidas Frías', emoji: '🥤' },
  { id: 6, name: 'Jugo Natural', description: 'Jugo de fruta natural', price: 3, category: 'Bebidas Frías', emoji: '🧃' },
  { id: 7, name: 'Croissant', description: 'Croissant de mantequilla', price: 2.5, category: 'Repostería', emoji: '🥐' },
  { id: 8, name: 'Muffin de Arándanos', description: 'Muffin casero con arándanos', price: 2.75, category: 'Repostería', emoji: '🧁' },
  { id: 9, name: 'Sándwich de Jamón y Queso', description: 'Sándwich caliente', price: 4, category: 'Sándwiches', emoji: '🥪' },
  { id: 10, name: 'Tostada con Aguacate', description: 'Pan tostado con aguacate', price: 3.5, category: 'Sándwiches', emoji: '🥑' }
];

export const tables = [
  { id: 1, number: 1, capacity: 2, status: 'disponible' },
  { id: 2, number: 2, capacity: 2, status: 'disponible' },
  { id: 3, number: 3, capacity: 4, status: 'disponible' },
  { id: 4, number: 4, capacity: 4, status: 'disponible' },
  { id: 5, number: 5, capacity: 6, status: 'disponible' },
  { id: 6, number: 6, capacity: 6, status: 'disponible' },
  { id: 7, number: 7, capacity: 2, status: 'disponible' },
  { id: 8, number: 8, capacity: 2, status: 'disponible' }
];

export const inventory = [
  { id: 1, name: 'Café en grano', quantity: 5000, unit: 'g', minimum: 1000, cost: 0.015, active: true },
  { id: 2, name: 'Leche', quantity: 20, unit: 'L', minimum: 5, cost: 1.2, active: true },
  { id: 3, name: 'Azúcar', quantity: 3000, unit: 'g', minimum: 500, cost: 0.002, active: true },
  { id: 4, name: 'Vasos de papel 8 oz', quantity: 500, unit: 'unidad', minimum: 100, cost: 0.15, active: true },
  { id: 5, name: 'Vasos de papel 12 oz', quantity: 400, unit: 'unidad', minimum: 100, cost: 0.2, active: true },
  { id: 6, name: 'Chocolate en polvo', quantity: 1000, unit: 'g', minimum: 200, cost: 0.01, active: true },
  { id: 7, name: 'Té verde', quantity: 200, unit: 'bolsitas', minimum: 50, cost: 0.3, active: true },
  { id: 8, name: 'Croissants', quantity: 50, unit: 'unidad', minimum: 10, cost: 0.8, active: true },
  { id: 9, name: 'Pan para sándwich', quantity: 30, unit: 'unidad', minimum: 10, cost: 1.5, active: true },
  { id: 10, name: 'Jamón', quantity: 500, unit: 'g', minimum: 100, cost: 0.012, active: true }
];

export const clients = [
  { id: 1, name: 'Maria Gonzalez', phone: '3001234567', email: 'maria@email.com', points: 150, total: 250.5 },
  { id: 2, name: 'Carlos Rodriguez', phone: '3009876543', email: 'carlos@email.com', points: 85, total: 175 },
  { id: 3, name: 'Ana Martinez', phone: '3005551234', email: 'ana@email.com', points: 220, total: 450.75 }
];

export const employees = [
  { id: 1, name: 'Ana Torres', role: 'administrador', username: 'ana.torres', shift: 'manana', active: true },
  { id: 2, name: 'Luis Mendoza', role: 'barista', username: 'luis.mendoza', shift: 'manana', active: true },
  { id: 3, name: 'Carla Rios', role: 'mesero', username: 'carla.rios', shift: 'tarde', active: true },
  { id: 4, name: 'Jorge Salas', role: 'cajero', username: 'jorge.salas', shift: 'tarde', active: true },
  { id: 5, name: 'Marta Lugo', role: 'barista', username: 'marta.lugo', shift: 'noche', active: false }
];

export const initialComments = [
  { id: 1, name: 'María', message: 'Excelente atención y café.' },
  { id: 2, name: 'Carlos', message: 'Me encantó el cappuccino.' }
];

export const initialSuggestions = [
  { id: 1, name: 'Ana', message: 'Agregar más opciones sin azúcar.' }
];
