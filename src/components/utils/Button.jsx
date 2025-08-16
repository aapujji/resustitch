const Button = ({type="button", name, buttonText, onClick}) => {
    return (
        <button type={type} name={name} className="button" onClick={(e) => onClick?.(e)}>{buttonText}</button>
    )
}

export default Button;