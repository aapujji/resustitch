import { useState } from "react";
import React from "react";
import Label from "./Label";
import Input from "./Input";
import { formatDate } from "../data";

const FormField = ({inputType, userDetailId, userDetailName, userDetailValue, updateUserDetails, elem}) => {
    const onClick = () => {
        setIsEditing(true);
    }
    elem.props["onClick"] = onClick;
    elem.props['data-id'] = userDetailId;
    elem.props['className'] = "field";
    const [elemData, setElemData] = useState(elem);

    const [isEditing, setIsEditing] = useState(false);
    
    const onBlur = (e) => {
        updateUserDetails(e);
        const newElem = {...elemData};
        let value = e.target.value;
        if (e.target.type === "date") {
            value = formatDate(value);
        }
        newElem.children = value ? value : userDetailName;
        setElemData(newElem);
        setIsEditing(false);
    }

    return (
        <div className="form-field">
            {/* <Label htmlFor={userDetailId} textContent={userDetailName} /> */}
            {isEditing && <Input type={inputType} name={userDetailId} value={userDetailValue} onBlur={onBlur} onChange={updateUserDetails} placeholder={userDetailName} /> }
            {!isEditing && React.createElement(elemData.type, elemData.props, elemData.children)}
        </div>
    )
}

export default FormField;