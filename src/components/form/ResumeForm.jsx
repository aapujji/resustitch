import EducationForm from "./EducationForm";
import UserDetailsForm from "./UserDetailsForm";
import WorkHistoryForm from "./WorkHistoryForm";
import '../../css/form.css';

const ResumeForm = ({props}) => {
    const {
        user,
        education,
        workHistory,
        setUser,
        setEducation,
        setWorkHistory,
    } = props;
    return (
        <div className="resume-form flex">
            <UserDetailsForm user={user} setUser={setUser} />
            <EducationForm education={education} setEducation={setEducation} />
            <WorkHistoryForm workHistory={workHistory} setWorkHistory={setWorkHistory} />
        </div>
    )
}

export default ResumeForm;