import FormField from "./FormField";
import Button from "../utils/Button";
import { workHistoryObject } from '../../data';

const WorkHistoryForm = ({workHistory, setWorkHistory}) => {
    const updateWorkHistory = (e) => {
        const value = e.target.value;
        const attribute = e.target.name;
        const id = e.target.closest(".work-history-form").dataset.id;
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