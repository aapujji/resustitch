import FormField from "./FormField";
import Button from "./Button";
import { educationObject, getEducation } from "../data";
import { useState } from "react";

const EducationForm = () => {
    const [education, setEducation] = useState(getEducation());

    const updateEducation = (e) => {
        const value = e.target.value;
        const attribute = e.target.name;
        const id = e.target.closest(".education").dataset.id;
        const currentEducation = [...education];
        currentEducation.map((item) => {
            if (item.id === id) item[attribute] = value;
        });
        setEducation(currentEducation);
    }

    const addEducation = () => {
        const currentEducation = [...education]; 
        const newEducationItem = educationObject();
        currentEducation.push(newEducationItem);
        setEducation(currentEducation);
    }

    return (
        <div className="resume-section">
            <h2>Education</h2>
            <Button buttonText="+ Add Education" onClick={addEducation} />
            {education && education.map((item) => {
                return (
                    <div className="education" key={item.id} data-id={item.id}>
                        <FormField 
                            userDetailId="schoolName" 
                            userDetailName="Name of Institution"
                            userDetailValue={item.schoolName} 
                            updateUserDetails={updateEducation} 
                            elem={{
                                type:'h3', 
                                props: {}, 
                                children: item.schoolName ? item.schoolName : 'Name of Institution'
                            }}
                        />
                        <FormField 
                            userDetailId="degree"
                            userDetailName="Degree"
                            userDetailValue={item.degree} 
                            updateUserDetails={updateEducation} 
                            elem={{
                                type:'h4', 
                                props: {}, 
                                children: item.degree ? item.degree : 'Degree'
                            }}
                        />
                        <FormField 
                            inputType="date"
                            userDetailId="dateStarted"
                            userDetailName="Date Started"
                            userDetailValue={item.dateStarted} 
                            updateUserDetails={updateEducation} 
                            elem={{
                                type:'span', 
                                props: {}, 
                                children: item.dateStarted ? item.dateStarted : 'Date Started'
                            }}
                        />
                        <FormField 
                            inputType="date"
                            userDetailId="dateEnded"
                            userDetailName="Date Ended"
                            userDetailValue={item.dateEnded} 
                            updateUserDetails={updateEducation} 
                            elem={{
                                type:'span', 
                                props: {}, 
                                children: item.dateEnded ? item.dateEnded : 'Date Ended'
                            }}
                        />
                    </div>
                )
            })}
        </div>
    )
}

export default EducationForm;