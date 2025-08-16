import FormField from "./FormField";
import Button from "../utils/Button";
import { setData, workHistoryObject, responsibilityObject } from '../../data';

const WorkHistoryForm = ({workHistory, setWorkHistory}) => {
    const updateWorkHistory = (workHistory) => {
        setWorkHistory(workHistory);
        setData("workHistoryData", workHistory);
    }

    const updateWorkItem = (e) => {
        const value = e.target.value;
        const attribute = e.target.name;
        const id = e.target.closest(".work-history-form").dataset.id;
        const currentWorkHistory = [...workHistory];
        currentWorkHistory.map((item) => {
            if (item.id === id) item[attribute] = value;
        });
        updateWorkHistory(currentWorkHistory);
    }

    const updateResponsibilities = (e) => {
        const value = e.target.value;
        const workHistoryId = e.target.closest(".work-history-form").dataset.id;
        const id = e.target.closest(".resp-form").dataset.id;
        const currentWorkHistory = [...workHistory];
        currentWorkHistory.map((item) => {
            if (item.id === workHistoryId) {
                item.responsibilities.map((resp) => {
                    if (resp.id === id) {
                        resp.content = value;
                    }
                })
            }
        });
        updateWorkHistory(currentWorkHistory);
    }

    const addWorkHistory = () => {
        const currentWorkHistory = [...workHistory];
        const newWorkHistoryItem = workHistoryObject();
        currentWorkHistory.push(newWorkHistoryItem);
        setWorkHistory(currentWorkHistory);
    }

    const addResponsibility = (e) => {
        const newResponsibility = responsibilityObject();
        const id = e.target.closest(".work-history-form").dataset.id;
        const currentWorkHistory = [...workHistory];
        currentWorkHistory.map((item) => {
            if (item.id === id) item.responsibilities.push(newResponsibility);
        });
        updateWorkHistory(currentWorkHistory);
    }

    return (
        <div className="resume-section flex">
            <div className="section-header">
                <h2>Work History</h2>
                <Button buttonText="Add" onClick={addWorkHistory} />
            </div>            
            {workHistory && workHistory.map((item,index) => {
                return (
                    <div className="work-history-form flex" key={item.id} data-id={item.id}>
                        <FormField 
                            id={`companyName-${index}`}
                            name="companyName" 
                            labelContent="Company Name" 
                            value={item.companyName} 
                            onChange={updateWorkItem}
                        />
                        <FormField 
                            id={`position-${index}`}
                            name="position" 
                            labelContent="Position" 
                            value={item.position} 
                            onChange={updateWorkItem}
                        />
                        <div className="responsibilities-form">
                            {item.responsibilities && item.responsibilities.map((responsibility,index) => {
                                return (
                                    <div key={responsibility.id} data-id={responsibility.id} className="resp-form">
                                        <FormField
                                            id={`responsibility-${index}`}
                                            name="responsibility"
                                            value={responsibility.content}
                                            labelContent="Responsibility"
                                            onChange={updateResponsibilities}
                                        />
                                    </div>
                                )
                            })}
                        </div>
                        <Button buttonText="+ Add Responsibility" name="responsibility" onClick={addResponsibility} />
                        <FormField 
                            id={`dateStarted-${index}`}
                            inputType="date"
                            name="dateStarted" 
                            labelContent="Date Started" 
                            value={item.dateStarted} 
                            onChange={updateWorkItem}
                        />
                        <FormField 
                            id={`dateEnded-${index}`}
                            inputType="date"
                            name="dateEnded" 
                            labelContent="Date Ended" 
                            value={item.dateEnded} 
                            onChange={updateWorkItem}
                        />
                    </div>
                )
            })}
        </div>
    )
}

export default WorkHistoryForm;