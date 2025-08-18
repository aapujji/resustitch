import EducationForm from "./form/EducationForm";
import UserDetailsForm from "./form/UserDetailsForm";
import WorkHistoryForm from "./form/WorkHistoryForm";
// import Button from "./utils/Button";
// import Icon from "./utils/Icon";
// import downloadImg from '../../assets/download.svg';
// import { jsPDF } from 'jsPDF';
import '../css/form.css';

const ResumeForm = ({props}) => {
    const {
        user,
        education,
        workHistory,
        setUser,
        setEducation,
        setWorkHistory,
    } = props;

    // const downloadIcon = <Icon imgSrc={downloadImg} alt="downlaod pdf" width="24" />;

    // const downloadPDF = () => {
    //     const pdf = new jsPDF();
    //     const resume = document.querySelector(".resume");
    //     console.log(doc);
    // }

    return (
        <div className="resume-form flex">
            {/* <Button classNames="download-button" icon={downloadIcon} buttonText="Download PDF" onClick={downloadPDF} />             */}
            <UserDetailsForm user={user} setUser={setUser} />
            <EducationForm education={education} setEducation={setEducation} />
            <WorkHistoryForm workHistory={workHistory} setWorkHistory={setWorkHistory} />
        </div>
    )
}

export default ResumeForm;