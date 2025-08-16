import { formatDate } from '../data';
import '../css/resume.css';

const Resume = ({user, education, workHistory}) => {
    return (
        <div className="resume grid">
            <div className="personal-info">
                <h1>{user.fullName}</h1>
                <div className="contact-info">
                    <span>{user.email}</span>
                    <span>{user.phone}</span>
                    <span>
                        <span>{user.city}</span>{(user.city && user.state) && <span>, </span>}<span>{user.state}</span>
                    </span>
                </div>
            </div>
            <div className="work-history">
                <h2>Experience</h2>
                {workHistory && workHistory.map((item) => {
                    return (
                        <div key={item.id} className="">
                            <h3>{item.companyName}</h3>
                            <h4>{item.position}</h4>
                            <ul className="responsibilities">
                                {item.responsibilities && item.responsibilities.map((responsibility) => {
                                    <li className="responsibility-item">{responsibility}</li>
                                })}
                            </ul>
                            <div className="work-dates flex">
                                <p>{item.dateStarted && formatDate(item.dateStarted)}</p> - <p>{item.dateEnded ? formatDate(item.dateEnded) : "Present"}</p>
                            </div>
                        </div>
                    )
                })}
            </div>            
            <div className="education">
                <h2>Education</h2>
                {education && education.map((item) => {
                    return (
                        <div key={item.id} className="education-item">
                            <h3>{item.schoolName}</h3>
                            <h4>{item.degree}</h4>
                            <p>{item.graduationYear}</p>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default Resume;