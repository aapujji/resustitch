import Label from "../utils/Label";
import Input from "../utils/Input";

const FormField = (props) => {
    const {
        id,
        inputType,
        inputMode,
        name,
        value,
        onChange,
        placeholder,
        labelContent,
    } = props;

    return (
        <div className="form-field">
            <Label htmlFor={id ? id : name} content={labelContent} />
            <Input id={id} type={inputType} inputMode={inputMode} name={name} value={value} onChange={onChange} placeholder={placeholder} />
        </div>
    )
}

export default FormField;