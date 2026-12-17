
import { useState, type FormEvent } from 'react';
import './App.css';
import EnrolmentForm from './components/EnrolmentForm/EnrolmentForm';
import EnrolList from './components/EnrolList/EnrolList';
import type { Student } from './entities/Student';

function App() {
    const [program, setProgram] = useState("UG");
    const [ugEnrolments, setUGEnrolments] = useState(0);
    const [pgEnrolments, setPGEnrolments] = useState(0);
    const [student, setStudent] = useState<Student | undefined>(undefined);
    const [editingStudent, setEditingStudent] = useState<Student>();

    const handleChangeProgram = (event: FormEvent<HTMLLIElement>) => {
        setProgram((event.target as HTMLInputElement).value);
    };

    const handleChangeEnrolments = (updateEnrolments: number) => {
        program === "UG"
            ? setUGEnrolments(updateEnrolments)
            : setPGEnrolments(updateEnrolments);
    };

    const selectedEnrolments = (): number => {
        return program === "UG" ? ugEnrolments : pgEnrolments;
    };

    const handleStudentChanged = (newStudent: Student) => {
        setStudent(newStudent);
    };

    const handleStudentRemoved = (student: Student): void => {
        student.program === "UG"
            ? setUGEnrolments(prev => Math.max(0, prev - 1))
            : setPGEnrolments(prev => Math.max(0, prev - 1));
    };

    const handleStudentEditing = (student: Student): void => {
        setProgram(student.program);
        setEditingStudent({ ...student });
    };

    return (
        <div className="App">
            <div className="programs">
                <ul className="ulEnrol">
                    <li className="parentLabels" onChange={handleChangeProgram}>
                        <input
                            type="radio"
                            value="UG"
                            name="programGroup"
                            checked={program === "UG"}
                            readOnly
                        />
                        Grado

                        <input
                            type="radio"
                            className="radioSel"
                            value="PG"
                            name="programGroup"
                            checked={program === "PG"}
                            readOnly
                        />
                        Postgrado
                    </li>

                    <li>Matriculaciones actuales: {selectedEnrolments()}</li>
                </ul>
            </div>

            <EnrolmentForm
                chosenProgram={program}
                onChangeEnrolments={handleChangeEnrolments}
                currentEnrolments={selectedEnrolments()}
                onStudentChanged={handleStudentChanged}
                editingStudent={editingStudent}
            />

            <EnrolList
                student={student}
                onStudentRemoved={handleStudentRemoved}
                onStudentEditing={handleStudentEditing}
            />
        </div>
    );
}

export default App;
