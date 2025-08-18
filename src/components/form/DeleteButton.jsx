import Button from "../utils/Button";
import Icon from "../utils/Icon";
import trashIcon from '../../assets/trash.svg';

const DeleteButton = (props) => {
    const { onClick } = props;
    const icon = <Icon imgSrc={trashIcon} alt="delete" />
    return <Button icon={icon} onClick={onClick} classNames="delete-button" />
}

export default DeleteButton;