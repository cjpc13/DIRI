import React, { useMemo, useState, useEffect} from "react";
import { useParams } from "react-router";
import { ItemsViewModel } from "../../viewModel/ItemsViewModel";
import { useItemsViewModel } from "../../viewModel/useItemsViewModel";
import SearchModal from "../components/SearchModal";

const ItemsPage: React.FC = () =>{

    const { id } = useParams<{ id?: string}>();
    const viewModel = useMemo(() => new ItemsViewModel(), []);
    const { items, selectedItem, selectItem, searchItem, clearSelectedItem } = useItemsViewModel(viewModel);

    const [searchTerm, setSearchTerm] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [filterTerm, setFilterTerm] = useState("");

    useEffect(() =>{
        if(id === undefined){
            clearSelectedItem();
            return;
        }

        const itemId = Number(id);

        if(!Number.isInteger(itemId) || itemId <= 0){
            clearSelectedItem();
            return;
        }

        selectItem(itemId);
    }, [id, selectItem, clearSelectedItem]);

    const visibleItems = id === undefined ? items : items.filter(item => item.id === Number(id));
    const filteredItems = visibleItems.filter((item) =>{
        const term = filterTerm.trim().toLowerCase();

        if(!term) return true;

        const campos = [item.id, item.name, item.price, item.category, item.stock];

        return campos.some(campo => String(campo).toLowerCase().includes(term));
    });


    const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if(!searchTerm.trim()) return;

        const encontrado = searchItem(searchTerm);

        if(encontrado){
            setIsModalOpen(false);
        }else{
            setIsModalOpen(true);
        }
    };

    return(
        <div>
            <h1>Productos</h1>
            <p>Total de productos: {items.length}</p>

            <h2>Buscar producto</h2>
            <form onSubmit={handleSearch}>
                <input type="text" placeholder="Buscar por ID o nombre..." value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)}/>
                <button type="submit">Buscar</button>
            </form>

            <h2>Listado de productos</h2>

            <input type="text" placeholder="Filtrar por contenido..." value={filterTerm} onChange={(event) => setFilterTerm(event.target.value)}/>

            <table className="item-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                    </tr>
                </thead>

                <tbody>
                    {filteredItems.length > 0 ? (
                        filteredItems.map((item) => (
                            <tr key={item.id}>
                                <td>{item.id}</td>
                                <td>
                                    <button type="button" onClick={() => selectItem(item.id)}>
                                        {item.name}
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={2}>
                                No hay productos que coincidan con el filtro.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>

            <h2>Producto seleccionado</h2>
            {selectedItem ? (
                <div className="item-details">
                    <p><strong>ID:</strong> {selectedItem.id}</p>
                    <p><strong>Nombre:</strong> {selectedItem.name}</p>
                    <p><strong>Precio:</strong> {selectedItem.price} €</p>
                    <p><strong>Categoría:</strong> {selectedItem.category}</p>
                    <p><strong>Stock:</strong> {selectedItem.stock}</p>
                </div>
            ) : (
                <p>No hay ningún producto seleccionado.</p>
            )}

            <SearchModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} message={`No existe ningún producto que coincida con "${searchTerm}".`}/>
        </div>
    );
};

export default ItemsPage;