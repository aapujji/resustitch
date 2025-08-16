import './css/App.css'
import { getEducation, getUserDetails, getWorkHistory } from './data';
import Sidebar from './components/Sidebar';
import Resume from './components/Resume';
import { useState } from 'react';

function App() {
    const [user, setUser] = useState(getUserDetails());
    const [education, setEducation] = useState(getEducation());
    const [workHistory, setWorkHistory] = useState(getWorkHistory());

    const data = {
        user,
        education,
        workHistory,
        setUser,
        setEducation,
        setWorkHistory,
    };

    return (
        <div className="container grid">
            <Sidebar props={data} />
            <main className="main-content">
                <Resume user={data.user} education={data.education} workHistory={data.workHistory} />
            </main>
        </div>
    )
}

export default App
