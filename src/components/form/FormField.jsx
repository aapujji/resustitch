import Label from "../utils/Label";
import Input from "../utils/Input";

const FormField = (props) => {
    const {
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
            <Label htmlFor={name} content={labelContent} />
            <Input type={inputType} inputMode={inputMode} name={name} value={value} onChange={onChange} placeholder={placeholder} />
        </div>
    )
}

export default FormField;