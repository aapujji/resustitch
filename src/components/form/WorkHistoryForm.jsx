import FormField from "./FormField";
import Button from "../utils/Button";
import { setData, workHistoryObject, responsibilityObject } from '../../data';

const WorkHistoryForm = ({workHistory, setWorkHistory}) => {
    const updateWorkHistory = (e, newValue = null) => {
        const value = newValue ? newValue : e.target.value;
        const attribute = e.target.name;
        const id = e.target.closest(".work-history-form").dataset.id;
        const currentWorkHistory = [...workHistory];
        currentWorkHistory.map((item) => {
            if (item.id === id) {
                if (attribute === "responsibility") {
                    const respId = e.target.closest(".responsibility-item").dataset.id;
                    if (respId) {
                        item.responsibilities.map(resp => {
                            if (resp.id === respId) {
                                resp.content = value;
                            }
                        })
                    } else {
                        item.responsibilities.push(value);
                    }
                } else {
                    item[attribute] = value;
                }
            }
        });
        setWorkHistory(currentWorkHistory);
        setData("workHistoryData", currentWorkHistory);   
    }

    const addWorkHistory = () => {
        const currentWorkHistory = [...workHistory];
        const newWorkHistoryItem = workHistoryObject();
        currentWorkHistory.push(newWorkHistoryItem);
        setWorkHistory(currentWorkHistory);
    }

    const addResponsibility = (e) => {
        const newResponsibility = responsibilityObject();
        updateWorkHistory(e, newResponsibility);
    }

    const updateResponsibility = (e) => {

    }

    return (
        <div className="resume-section flex">
            <h2>Work History</h2>            
            {workHistory && workHistory.map((item) => {
                return (
                    <div className="work-history-form flex" key={item.id} data-id={item.id}>
                        <FormField 
                            name="companyName" 
                            labelContent="Company Name" 
                            value={item.companyName} 
                            onChange={updateWorkHistory}
                        />
                        <FormField 
                            name="position" 
                            labelContent="Position" 
                            value={item.position} 
                            onChange={updateWorkHistory}
                        />
                        <div className="responsibilities-form">
                            {item.responsibilities && item.responsibilities.map((responsibility) => {
                                return (
                                    <div key={responsibility.id} data-id={responsibility.id} className="responsibility-item">
                                        <FormField
                                            name="responsibility"
                                            value={responsibility.content}
                                            labelContent="Responsibility"
                                            onChange={updateWorkHistory}
                                        />
                                    </div>
                                )
                            })}
                        </div>
                        <Button buttonText="+ Add Responsibility" name="responsibility" onClick={addResponsibility} />
                        <FormField 
                            inputType="date"
                            name="dateStarted" 
                            labelContent="Date Started" 
                            value={item.dateStarted} 
                            onChange={updateWorkHistory}
                        />
                        <FormField 
                            inputType="date"
                            name="dateEnded" 
                            labelContent="Date Ended" 
                            value={item.dateEnded} 
                            onChange={updateWorkHistory}
                        />
                    </div>
                )
            })}
            <Button buttonText="+ Add Work History" onClick={addWorkHistory} />    
        </div>
    )
}

export default WorkHistoryForm;