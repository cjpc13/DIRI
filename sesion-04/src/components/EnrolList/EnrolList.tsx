
import { useEffect, useState } from "react";
import type { Student } from "../../entities/Student";
import "./EnrolList.css";

import {
    DataGrid,
    DataGridHeader,
    DataGridHeaderCell,
    DataGridBody,
    DataGridRow,
    DataGridCell,
    createTableColumn,
    type TableColumnDefinition,
} from "@fluentui/react-components";

import { MdEdit, MdDelete } from "react-icons/md";

interface EnrolListProps {
    student?: Student;
    onStudentRemoved: (student: Student) => void;
    onStudentEditing: (student: Student) => void;
}

function EnrolList(props: EnrolListProps) {
    const [items, setItems] = useState<Student[]>([]);

    useEffect(() => {
        if (props.student) {
            const editado = props.student;

            if (editado.id === undefined) {
                const student: Student = {
                    ...editado,
                    id: crypto.randomUUID()
                };

                // eslint-disable-next-line react-hooks/set-state-in-effect
                setItems(prev => [...prev, student]);
            } else {
                // eslint-disable-next-line react-hooks/set-state-in-effect
                setItems(prev => prev.map(s =>
                    s.id === editado.id ? editado : s
                ));
            }
        }
    }, [props.student]);

    const handleEdit = (item: Student): void => {
        props.onStudentEditing(item);
    };

    const handleDelete = (item: Student): void => {
        setItems(prev => prev.filter(i => i.id !== item.id));
        props.onStudentRemoved(item);
    };

    const columns: TableColumnDefinition<Student>[] = [
        createTableColumn<Student>({
            columnId: "firstName",
            renderHeaderCell: () => "Nombre",
            renderCell: (item) => item.firstName
        }),

        createTableColumn<Student>({
            columnId: "lastName",
            renderHeaderCell: () => "Apellidos",
            renderCell: (item) => item.lastName
        }),

        createTableColumn<Student>({
            columnId: "program",
            renderHeaderCell: () => "Estudios",
            renderCell: (item) => item.program
        }),

        createTableColumn<Student>({
            columnId: "actions",
            renderHeaderCell: () => "Acciones",
            renderCell: (item) => (
                <div className="row-actions">
                    <button
                        type="button"
                        className="edit-button"
                        aria-label={`Editar ${item.firstName}`}
                        onClick={() => handleEdit(item)}
                    >
                        <MdEdit />
                    </button>

                    <button
                        type="button"
                        className="delete-button"
                        aria-label={`Borrar ${item.firstName}`}
                        onClick={() => handleDelete(item)}
                    >
                        <MdDelete />
                    </button>
                </div>
            )
        })
    ];

    return (
        <div className="enrolList">
            <DataGrid
                items={items}
                columns={columns}
                getRowId={(item) => item.id ?? ""}
            >
                <DataGridHeader>
                    <DataGridRow>
                        {({ renderHeaderCell }) => (
                            <DataGridHeaderCell>
                                {renderHeaderCell()}
                            </DataGridHeaderCell>
                        )}
                    </DataGridRow>
                </DataGridHeader>

                <DataGridBody<Student>>
                    {({ item, rowId }) => (
                        <DataGridRow<Student> key={rowId}>
                            {({ renderCell }) => (
                                <DataGridCell>
                                    {renderCell(item)}
                                </DataGridCell>
                            )}
                        </DataGridRow>
                    )}
                </DataGridBody>
            </DataGrid>
        </div>
    );
}

export default EnrolList;
