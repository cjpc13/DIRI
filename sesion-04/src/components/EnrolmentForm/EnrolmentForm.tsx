
import { useEffect, useRef, useState, type FormEvent } from 'react';
import './EnrolmentForm.css';
import type { Student } from '../../entities/Student';

interface EnrolmentFormProps {
    chosenProgram: string;
    currentEnrolments: number;
    onChangeEnrolments: (updateEnrolments: number) => void;
    onStudentChanged: (student: Student) => void;
    editingStudent?: Student;
}

function EnrolmentForm(props: EnrolmentFormProps) {
    const nameInputRef = useRef<HTMLInputElement>(null);

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [welcomeMessage, setWelcomeMessage] = useState("");
    const [btnTitle, setBtnTitle] = useState("Registrar");
    const [editingStudentID, setEditingStudentID] = useState<string>();

    useEffect(() => {
        if (props.editingStudent) {
            setEditingStudentID(props.editingStudent.id);
            setFirstName(props.editingStudent.firstName);
            setLastName(props.editingStudent.lastName);
            setBtnTitle("Actualizar");
        }
    }, [props.editingStudent]);

    const limpiar = () => {
        setEditingStudentID(undefined);
        setFirstName("");
        setLastName("");
        setBtnTitle("Registrar");
        nameInputRef.current?.focus();
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setWelcomeMessage(`Bienvenido/a ${firstName} ${lastName}`);

        // Solo contamos las matrículas nuevas.
        if (editingStudentID === undefined) {
            props.onChangeEnrolments(props.currentEnrolments + 1);
        }

        const student: Student = {
            id: editingStudentID,
            firstName: firstName,
            lastName: lastName,
            program: props.chosenProgram
        };

        props.onStudentChanged(student);

        limpiar();
    };

    return (
        <div>
            <form className="enrolForm" onSubmit={handleSubmit}>
                <h1>Datos del estudiante - {props.chosenProgram}</h1>

                <label>Nombre:</label>
                <input
                    type="text"
                    name="fname"
                    onChange={(event) => setFirstName(event.target.value)}
                    ref={nameInputRef}
                    value={firstName}
                />

                <label>Apellidos:</label>
                <input
                    type="text"
                    name="lname"
                    onChange={(event) => setLastName(event.target.value)}
                    value={lastName}
                />

                <input type="submit" value={btnTitle} />

                <button type="button" onClick={limpiar}>
                    Cancelar
                </button>

                <label id="studentMsg" className="message">
                    {welcomeMessage}
                </label>
            </form>
        </div>
    );
}

export default EnrolmentForm;
