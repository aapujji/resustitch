const Label = ({htmlFor, textContent, hidden}) => {
    return (
        <label 
            htmlFor={htmlFor} 
            className="label">{textContent}
        </label>
    )
}

export default Label;