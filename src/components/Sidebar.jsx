import ResumeForm from "./ResumeForm";

const Sidebar = ({props}) => {
    return (
        <aside className="sidebar">
            <ResumeForm props={props} />
        </aside>
    )
}

export default Sidebar;