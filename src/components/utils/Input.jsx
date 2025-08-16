const Input = ({name, onChange, value = "", type="text", inputMode = "text", placeholder = "", autocomplete = "off"}) => {
    return (
        <input 
            id={name}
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