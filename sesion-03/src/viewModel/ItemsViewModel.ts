import { getAllItems, getItemById, type Item } from "../model/itemsModel";

export class ItemsViewModel{
    private items: Item[] = getAllItems();
    private selectedItem: Item | null = null;
    private subscribers: Array<() => void> = [];

    public getItems(): Item[]{
        return this.items;
    }

    public getSelectedItem(): Item | null{
        return this.selectedItem;
    }

    public subscribe(callback: () => void): () => void{
        this.subscribers.push(callback);

        return () => {
            this.subscribers = this.subscribers.filter(
                sub => sub !== callback
            );
        };
    }

    private notifyChange(): void{
        this.subscribers.forEach(cb => cb());
    }

    public selectItem(id: number): void{
        this.selectedItem = getItemById(id) ?? null;
        this.notifyChange();
    }

    public clearSelectedItem(): void{
        this.selectedItem = null;
        this.notifyChange();
    }

    public searchItem(searchTerm: string): boolean{

        const term = searchTerm.trim().toLowerCase();

        if(!term){
            return false;
        }

        const encontrado = this.items.find(item =>
            item.id.toString() === term ||
            item.name.toLowerCase().includes(term)
        );

        this.selectedItem = encontrado ?? null;
        this.notifyChange();
        return encontrado !== undefined;

    }
}