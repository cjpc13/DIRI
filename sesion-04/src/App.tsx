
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

    return (
        <div className="App">
            <div className="programs">
                <ul className="ulEnrol">
                    <li className="parentLabels" onChange={handleChangeProgram}>
                        <input
                            type="radio"
                            value="UG"
                            name="programGroup"
                            defaultChecked
                        />
                        Grado

                        <input
                            type="radio"
                            className="radioSel"
                            value="PG"
                            name="programGroup"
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
            />

            <EnrolList
                student={student}
                onStudentRemoved={handleStudentRemoved}
            />
        </div>
    );
}

export default App;
