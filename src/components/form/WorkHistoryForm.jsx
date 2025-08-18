import FormField from "./FormField";
import Button from "../utils/Button";
import DeleteButton from "./DeleteButton";
import Icon from "../utils/Icon";
import { setData, workHistoryObject, responsibilityObject } from '../../data';
import removeImg from '../../assets/remove.svg';

const WorkHistoryForm = ({workHistory, setWorkHistory}) => {
    const removeIcon = <Icon imgSrc={removeImg} alt="ermove" />

    const updateWorkHistory = (newWorkHistory) => {
        setWorkHistory(newWorkHistory);
        setData("workHistoryData", newWorkHistory);
    }

    const getTarget = (e) => {
        return {
            type: e.target.type,
            value: e.target.value,
            dateValue: e.target.valueAsDate,
            attribute: e.target.name,
            workHistoryId: e.target.closest(".work-history-form").dataset.id,
            respId: e.target.closest(".resp-form") ? e.target.closest(".resp-form").dataset.id : null,
        }
    }

    const updateWorkItem = (e) => {
        const { type, value, dateValue, attribute, workHistoryId } = getTarget(e);
        const currentWorkHistory = [...workHistory];
        currentWorkHistory.map((item) => {
            if (item.id === workHistoryId) item[attribute] = value;
        });
        updateWorkHistory(currentWorkHistory);
    }

    const updateResponsibilities = (e) => {
        const { value, workHistoryId, respId } = getTarget(e);
        const currentWorkHistory = [...workHistory];
        currentWorkHistory.map((item) => {
            if (item.id === workHistoryId) {
                item.responsibilities.map((resp) => {
                    if (resp.id === respId) {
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
        updateWorkHistory(currentWorkHistory);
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

    const deleteWorkHistory= (e) => {
        const id = e.target.closest(".work-history-form").dataset.id;
        const currentWorkHistory = [...workHistory];
        currentWorkHistory.map((item,index) => {
            if (item.id === id) {
                currentWorkHistory.splice(index, 1);
            }
        })
        updateWorkHistory(currentWorkHistory);
    }

    const deleteResponsibility = (e) => {
        const workHistoryId = e.target.closest(".work-history-form").dataset.id;
        const respId = e.target.closest(".resp-form").dataset.id;
        const currentWorkHistory = [...workHistory];
        currentWorkHistory.map((item) => {
            if (item.id === workHistoryId) {
                item.responsibilities.map((resp,index) => {
                    if (resp.id === respId) {
                        item.responsibilities.splice(index, 1);
                    }
                })
            }
        })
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
                        <DeleteButton onClick={deleteWorkHistory} />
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
                                        <Button icon={removeIcon} onClick={deleteResponsibility} />
                                    </div>
                                )
                            })}
                        </div>
                        <Button buttonText="+ Add Responsibility" name="responsibility" onClick={addResponsibility} classNames="add-resp-button" />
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