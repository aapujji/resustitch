import { setData } from "../../data";
import FormField from "./FormField";

const UserDetailsForm = ({user, setUser}) => {
    const updateUserDetails = (e) => {
        const value = e.target.value;
        const attribute = e.target.dataset.id;
        const updateUser = {...user};
        updateUser[attribute] = value;
        setUser(updateUser);
        setData("userDetails", updateUser);
    }

    return (
        <div className="resume-section flex">
            <div className="section-header">
                <h2>Personal Details</h2>
            </div>
            <FormField 
                name="fullName" 
                labelContent="Full Name" 
                value={user.fullName} 
                onChange={updateUserDetails}
            />
            <FormField 
                inputType="email"
                name="email" 
                labelContent="Email" 
                value={user.email} 
                autocomplete="on"
                onChange={updateUserDetails}
            />
            <FormField 
                inputType="tel"
                inputMode="numeric"
                name="phone" 
                labelContent="Phone" 
                value={user.phone} 
                onChange={updateUserDetails}
            />
            <FormField 
                name="city" 
                labelContent="City" 
                value={user.city} 
                onChange={updateUserDetails}
            />
            <FormField 
                name="state" 
                labelContent="State" 
                value={user.state} 
                onChange={updateUserDetails}
            />
        </div>
    )
}

export default UserDetailsForm;