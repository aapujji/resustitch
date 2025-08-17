const Button = ({type="button", name, classNames, icon, buttonText, onClick}) => {
    return (
        <button type={type} name={name} className={`button ${classNames ? classNames : ""}`} onClick={(e) => onClick?.(e)}>{icon ? icon : ""}{buttonText}</button>
    )
}

export default Button;