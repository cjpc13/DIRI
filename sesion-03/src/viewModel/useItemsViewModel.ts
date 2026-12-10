import { useState, useEffect, useCallback } from "react";
import type { Item } from "../model/itemsModel";
import { ItemsViewModel } from "./ItemsViewModel";

export const useItemsViewModel = (viewModel: ItemsViewModel) => {
    const [items, setItems] = useState<Item[]>(viewModel.getItems());
    const [selectedItem, setSelectedItem] = useState<Item | null>(
        viewModel.getSelectedItem()
    );

    useEffect(() => {
        const unsubscribe = viewModel.subscribe(() =>{
            setItems(viewModel.getItems());
            setSelectedItem(viewModel.getSelectedItem());
        });

        return () => unsubscribe();
    }, [viewModel]);

    const selectItem = useCallback((id: number) =>{
        viewModel.selectItem(id);
    }, [viewModel]);

    const searchItem = useCallback((searchTerm: string) =>{
        return viewModel.searchItem(searchTerm);
    }, [viewModel]);

    const clearSelectedItem = useCallback(() =>{
        viewModel.clearSelectedItem();
    }, [viewModel]);

    return{
        items,
        selectedItem,
        selectItem,
        searchItem,
        clearSelectedItem
    };
};