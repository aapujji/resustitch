import { formatPhoneNumber } from "../../data";

const Personal = (props) => {
    const { user } = props;
    const phone = user.phone ? formatPhoneNumber(user.phone) : "";
    return ( <div className="personal-info">
            <h1>{user.fullName}</h1>
            <div className="contact-info">
                <span>{user.email}</span>
                <span>{phone}</span>
                <span>
                    <span>{user.city}</span>{(user.city && user.state) && <span>,</span>} <span>{user.state}</span>
                </span>
            </div>
        </div>
    )
}

export default Personal;