const Education = (props) => {
    const { education } = props;
    return (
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
    )
}

export default Education;