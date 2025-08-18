import EducationForm from "./form/EducationForm";
import UserDetailsForm from "./form/UserDetailsForm";
import WorkHistoryForm from "./form/WorkHistoryForm";
import Button from "./utils/Button";
import Icon from "./utils/Icon";
import downloadImg from '../assets/download.svg';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import '../css/form.css';
import { useRef } from "react";

const ResumeForm = ({props}) => {
    const {
        user,
        education,
        workHistory,
        setUser,
        setEducation,
        setWorkHistory,
    } = props;

    const downloadIcon = <Icon imgSrc={downloadImg} alt="downlaod pdf" width="24" />;

    const downloadPDF = async () => {
        const filename = "resume.pdf";
        const resume = document.querySelector(".resume");
        const canvas = await html2canvas(resume);
        // console.log(canvas.toDataURL("image/png"));
        const imgData = canvas.toDataURL("image/png");
        const pdf = new jsPDF({
            orientation: "portrait",
            unit: "px",
            format: [canvas.width, canvas.height],
            putOnlyUsedFonts: true,
            compress: true,
        })
        console.log(canvas.width, canvas.height);
        pdf.addImage(imgData, 'PNG', 0 , 0, canvas.width, canvas.height);
        pdf.save(filename);
    }

    return (
        <div className="resume-form flex">
            <UserDetailsForm user={user} setUser={setUser} />
            <EducationForm education={education} setEducation={setEducation} />
            <WorkHistoryForm workHistory={workHistory} setWorkHistory={setWorkHistory} />
            <Button classNames="download-button" icon={downloadIcon} buttonText="Download PDF" onClick={downloadPDF} />
        </div>
    )
}

export default ResumeForm;