export interface Item{
    id: number;
    name: string;
    price: number;
    category: string;
    stock: number;
};

const items: Record<number, Item> = {
    1: {
        id: 1,
        name: "Teclado mecánico",
        price: 79.99,
        category: "Periféricos",
        stock: 15
    },
    2: {
        id: 2,
        name: "Ratón inalámbrico",
        price: 34.99,
        category: "Periféricos",
        stock: 25
    },
    3: {
        id: 3,
        name: "Monitor 27 pulgadas",
        price: 229.99,
        category: "Monitores",
        stock: 8
    },
    4: {
        id: 4,
        name: "Auriculares gaming",
        price: 59.99,
        category: "Audio",
        stock: 12
    },
    5: {
        id: 5,
        name: "Webcam Full HD",
        price: 49.99,
        category: "Accesorios",
        stock: 20
    }
};

export function getAllItems(): Item[]{
    return Object.values(items);
}

export function getItemById(id: number): Item | undefined{
    return items[id];
}