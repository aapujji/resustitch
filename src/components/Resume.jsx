import Personal from './resume/Personal';
import Education from './resume/Education';
import WorkHistory from './resume/WorkHistory';
import '../css/resume.css';

const Resume = ({user, education, workHistory}) => {
    return (
        <div className="resume grid">
            <Personal user={user} />
            <WorkHistory workHistory={workHistory} />
            <Education education={education} />
        </div>
    )
}

export default Resume;