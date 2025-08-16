import FormField from "./FormField";
import Button from "./Button";
import { getWorkHistory, workHistoryObject } from '../data';
import { useState } from "react";

const WorkHistoryForm = () => {
    const [workHistory, setWorkHistory] = useState(getWorkHistory());

    const updateWorkHistory = (e) => {
        const value = e.target.value;
        const attribute = e.target.name;
        const id = e.target.closest(".work-history").dataset.id;
        const currentWorkHistory = [...workHistory];
        currentWorkHistory.map((item) => {
            if (item.id === id) item[attribute] = value;
        });
        setWorkHistory(currentWorkHistory);        
    }

    const addWorkHistory = () => {
        const currentWorkHistory = [...workHistory];
        const newWorkHistoryItem = workHistoryObject();
        currentWorkHistory.push(newWorkHistoryItem);
        setWorkHistory(currentWorkHistory);
    }

    return (
        <div className="resume-section">
            <h2>Work History</h2>
            <Button buttonText="+ Add Work History" onClick={addWorkHistory} />                
            {workHistory && workHistory.map((item) => {
                return (
                    <div className="work-history" key={item.id} data-id={item.id}>
                        <FormField 
                            userDetailId="companyName" 
                            userDetailName="Company Name"
                            userDetailValue={item.companyName} 
                            updateUserDetails={updateWorkHistory} 
                            elem={{
                                type:'h3', 
                                props: {}, 
                                children: item.schoolName ? item.schoolName : 'Company Name'
                            }}
                        />
                        <FormField 
                            userDetailId="position"
                            userDetailName="Position"
                            userDetailValue={item.position} 
                            updateUserDetails={updateWorkHistory} 
                            elem={{
                                type:'h4', 
                                props: {}, 
                                children: item.position ? item.position : 'Position'
                            }}
                        />
                        <FormField 
                            inputType="date"
                            userDetailId="dateStarted"
                            userDetailName="Date Started"
                            userDetailValue={item.dateStarted} 
                            updateUserDetails={updateWorkHistory} 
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
                            updateUserDetails={updateWorkHistory} 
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

export default WorkHistoryForm;