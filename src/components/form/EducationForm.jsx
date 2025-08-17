import FormField from "./FormField";
import Button from "../utils/Button";
import Icon from "../utils/Icon";
import { educationObject, setData } from "../../data";

const EducationForm = ({education, setEducation}) => {
    const updateEducation = (e) => {
        const value = e.target.value;
        const attribute = e.target.name;
        const id = e.target.closest(".education-form").dataset.id;
        const currentEducation = [...education];
        currentEducation.map((item) => {
            if (item.id === id) item[attribute] = value;
        });
        setEducation(currentEducation);
        setData("educationData", currentEducation);
    }

    const addEducation = () => {
        const currentEducation = [...education]; 
        const newEducationItem = educationObject();
        currentEducation.push(newEducationItem);
        setEducation(currentEducation);
        setData("educationData", currentEducation);
    }

    const deleteEducation = (e) => {
        const id = e.target.closest(".education-form").dataset.id;
        const currentEducation = [...education];
        currentEducation.map((item,index) => {
            if (item.id === id) {
                currentEducation.splice(index, 1);
            }
        })
        updateEducation(currentEducation);
    }

    return (
        <div className="resume-section flex">
            <div className="section-header">
                <h2>Education</h2>
                <Button buttonText="Add" onClick={addEducation} />
            </div>
            {education && education.map((item,index) => {
                return (
                    <div className="education-form flex" key={item.id} data-id={item.id}>
                        <FormField 
                            id={`schoolName-${index}`}
                            name="schoolName" 
                            labelContent="Name of Institution" 
                            value={item.schoolName} 
                            onChange={updateEducation}
                        />
                        <FormField 
                            id={`degree-${index}`}
                            name="degree" 
                            labelContent="Degree" 
                            value={item.degree} 
                            onChange={updateEducation}
                        />
                        <FormField 
                            id={`graduationYear-${index}`}
                            name="graduationYear" 
                            labelContent="Graduation Year" 
                            value={item.graduationYear} 
                            onChange={updateEducation}
                        />
                        <Button buttonText="delete" onClick={deleteEducation} />
                    </div>
                )
            })}
        </div>
    )
}

export default EducationForm;