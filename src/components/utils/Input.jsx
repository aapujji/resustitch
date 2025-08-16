const Input = ({name, onChange, id="", value = "", type="text", inputMode = "text", placeholder = "", autocomplete = "off"}) => {
    return (
        <input 
            id={id ? id : name}
            autoFocus
            name={name}
            onChange={(e) => onChange(e)}
            value={value}
            type={type} 
            inputMode={inputMode}
            data-id={name}
            placeholder={placeholder}
            className="input" 
            autoComplete={autocomplete}
        />
    )
}

export default Input;