import { formatDate } from "../../data";
const WorkHistory = (props) => {
    const { workHistory } = props;
    return (
        <div className="work-history">
            <h2>Experience</h2>
            {workHistory && workHistory.map((item) => {
                return (
                    <div key={item.id} className="work-history-item">
                        <h3>{item.companyName}</h3>
                        <h4>{item.position}</h4>
                        <ul className="responsibilities">
                            {item.responsibilities.map((resp) => {
                                return resp.content ? <li key={resp.id} className="resp-item">{resp.content}</li> : null;
                            })}
                        </ul>
                        <div className="work-dates flex">
                            <p>{item.dateStarted && formatDate(item.dateStarted)}</p> 
                            {item.dateStarted && <span>-</span>} 
                            {<p>{item.dateEnded ? formatDate(item.dateEnded) : "Present"}</p>}
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

export default WorkHistory;