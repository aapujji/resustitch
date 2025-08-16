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
                            inputMode="numeric"
                            userDetailId="graduationYear"
                            userDetailName="Graduation Year"
                            userDetailValue={item.graduationYear} 
                            updateUserDetails={updateEducation} 
                            elem={{
                                type:'span', 
                                props: {}, 
                                children: item.graduationYear ? item.graduationYear : 'Graduation Year'
                            }}
                        />
                    </div>
                )
            })}
            <Button buttonText="+ Add Education" onClick={addEducation} />
        </div>
    )
}

export default EducationForm;