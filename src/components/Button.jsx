const Button = ({type="button", buttonText, onClick}) => {
    return (
        <button type={type} className="button" onClick={() => onClick()}>{buttonText}</button>
    )
}

export default Button;