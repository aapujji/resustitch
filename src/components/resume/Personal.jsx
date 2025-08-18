const Personal = (props) => {
    const { user } = props;
    return ( <div className="personal-info">
            <h1>{user.fullName}</h1>
            <div className="contact-info">
                <span>{user.email}</span>
                <span>{user.phone}</span>
                <span>
                    <span>{user.city}</span>{(user.city && user.state) && <span>,</span>} <span>{user.state}</span>
                </span>
            </div>
        </div>
    )
}

export default Personal;