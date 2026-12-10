import React from "react";
import "./SearchModal.css";

interface SearchModalProps{
    isOpen: boolean;
    onClose: () => void;
    message: string;
}

const SearchModal: React.FC<SearchModalProps> = ({isOpen, onClose, message}) => {
    if(!isOpen){
        return null;
    }

    return(
        <div className="modal-backdrop">
            <div className="modal-content" role="dialog" aria-modal="true" aria-labelledby="modal-title">
                <h2 id="modal-title">Producto no encontrado</h2>
                <p>{message}</p>

                <button type="button" onClick={onClose}>
                    Entendido
                </button>
            </div>
        </div>
    );
};

export default SearchModal;