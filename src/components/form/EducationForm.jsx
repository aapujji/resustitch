import FormField from "./FormField";
import Button from "../utils/Button";
import Icon from "../utils/Icon";
import { educationObject, setData } from "../../data";

const EducationForm = ({education, setEducation}) => {
    const updateEducation = (newEducation) => {
        setEducation(newEducation);
        setData("educationData", newEducation);
    }

    const getTarget = (e) => {
        return {
            value: e.target.value,
            attribute: e.target.name,
            educationId: e.target.closest(".education-form").dataset.id,
        }
    }

    const addEducation = () => {
        const currentEducation = [...education]; 
        const newEducationItem = educationObject();
        currentEducation.push(newEducationItem);
        updateEducation(currentEducation);
    }

    const updateEducationItem = (e) => {
        const { value, attribute, educationId } = getTarget(e);
        const currentEducation = [...education];
        currentEducation.map((item) => {
            if (item.id === educationId) item[attribute] = value;
        });
        updateEducation(currentEducation);
    }

    const deleteEducation = (e) => {
        const { educationId } = getTarget(e);
        const currentEducation = [...education];
        currentEducation.map((item,index) => {
            if (item.id === educationId) {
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
                            onChange={updateEducationItem}
                        />
                        <FormField 
                            id={`degree-${index}`}
                            name="degree" 
                            labelContent="Degree" 
                            value={item.degree} 
                            onChange={updateEducationItem}
                        />
                        <FormField 
                            id={`graduationYear-${index}`}
                            name="graduationYear" 
                            labelContent="Graduation Year" 
                            value={item.graduationYear} 
                            onChange={updateEducationItem}
                        />
                        <Button buttonText="delete" onClick={deleteEducation} />
                    </div>
                )
            })}
        </div>
    )
}

export default EducationForm;