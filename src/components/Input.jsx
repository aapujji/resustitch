const Input = ({name, onBlur, onChange, value = "", type="text", inputMode = "text", placeholder = ""}) => {
    return (
        <input 
            autoFocus
            name={name}
            onBlur={(e) => onBlur(e)}
            onChange={(e) => onChange(e)}
            value={value}
            type={type} 
            inputMode={inputMode}
            data-id={name}
            placeholder={placeholder}
            className="input" 
        />
    )
}

export default Input;