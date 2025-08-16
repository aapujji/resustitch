const Option = (value, displayName, selected) => {
    return (
        <option 
            value={value} 
            className="option" 
            selected={selected}>
                {displayName}
        </option>
    )
}

export default Option;