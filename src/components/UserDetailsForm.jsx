import FormField from "./FormField";
import { getUserDetails } from "../data";
import { useState } from "react";


const UserDetailsForm = () => {
    const [user, setUser] = useState(getUserDetails());

    const updateUserDetails = (e) => {
        const value = e.target.value;
        const attribute = e.target.dataset.id;
        const updateUser = {...user};
        updateUser[attribute] = value;
        setUser(updateUser);
    }

    return (
        <div className="resume-section">
            <FormField 
                userDetailId="fullName" 
                userDetailName="Full Name" 
                userDetailValue={user.fullName} 
                updateUserDetails={updateUserDetails} 
                elem={{
                    type:'h1', 
                    props: {}, 
                    children: user.fullName ? user.fullName : 'Full Name'
                }}
            />
            <div className="personal-details">
                <FormField 
                    userDetailId="email" 
                    userDetailName="Email" 
                    userDetailValue={user.email} 
                    updateUserDetails={updateUserDetails} 
                    elem={{
                        type:'span', 
                        props: {}, 
                        children: user.email ? user.email : 'Email'
                    }}
                />
                <FormField 
                    userDetailId="phone" 
                    userDetailName="Phone Number" 
                    userDetailValue={user.phone} 
                    updateUserDetails={updateUserDetails} 
                    elem={{
                        type:'span', 
                        props: {}, 
                        children: user.phone ? user.phone : 'Phone Number'
                    }}
                />
                <FormField 
                    userDetailId="city" 
                    userDetailName="City" 
                    userDetailValue={user.city} 
                    updateUserDetails={updateUserDetails} 
                    elem={{
                        type:'span', 
                        props: {}, 
                        children: user.city ? user.city : 'City'
                    }}
                />
                <FormField 
                    userDetailId="state" 
                    userDetailName="state" 
                    userDetailValue={user.state} 
                    updateUserDetails={updateUserDetails} 
                    elem={{
                        type:'span', 
                        props: {}, 
                        children: user.state ? user.state : 'State'
                    }}
                />
            </div>
        </div>
    )
}

export default UserDetailsForm;