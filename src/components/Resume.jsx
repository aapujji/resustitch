import UserDetailsForm from './UserDetailsForm';
import EducationForm from './EducationForm';
import WorkHistoryForm from './WorkHistoryForm';
import '../css/resume.css';

const Resume = () => {
    return (
        <div className="resume grid">
            <UserDetailsForm />
            <EducationForm />
            <WorkHistoryForm />
        </div>
    )
}

export default Resume;