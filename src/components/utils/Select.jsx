import Option from './Option';
const Select = ({options, onChange}) => {
    return (
        <select className="select">
            {options.map((option) => {
                return <Option 
                            key={option.value} 
                            value={option.value} 
                            displayName={option.displayName} 
                            onChange={(e) => onChange(e)} 
                        />
            })}
        </select>
    )
}

export default Select;