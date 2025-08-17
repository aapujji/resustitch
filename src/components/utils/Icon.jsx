const Icon = ({imgSrc, alt, width = "16", classNames}) => {
    return (
        <img src={imgSrc} alt={alt} className={`icon ${classNames}`} width={width} />
    )
}

export default Icon;