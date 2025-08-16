import '../css/resume.css';

const Resume = ({user, education, workHistory}) => {
    return (
        <div className="resume grid">
            <h1>{user.fullName}</h1>
            <div className="personal-details">
                <span>{user.email}</span>
                <span>{user.phone}</span>
                <span>
                    <span>{user.city}</span>{(user.city && user.state) && <span>,</span>}<span>{user.state}</span>
                </span>
            </div>
            <div className="education">
                {education && education.map((item) => {
                    return (
                        <div key={item.id} className="education-item">
                            <h2>{item.schoolName}</h2>
                            <h3>{item.degree}</h3>
                            <p>{item.graduationYear}</p>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default Resume;