import { format } from "date-fns";

const setData = (key, data) => {
    localStorage.setItem(key, JSON.stringify(data));
}

const education = [];
const workHistory = [];

const getData = (key) => {
    const savedData = JSON.parse(localStorage.getItem(key));
    if (savedData) return savedData;
}

const getUserDetails = () => {
    const user = getData("userDetails");
    return user ? user : userDetails;
}

const getEducation = () => {
    const educationData = getData("educationData");
    return educationData ? educationData : education;
}

const getWorkHistory = () => {
    const workHistoryData = getData("workHistoryData");
    return workHistoryData ? workHistoryData : workHistory;
}

const educationObject = () => {
    const obj = {
        id: crypto.randomUUID(),
        schoolName: "",
        degree: "",
        graduationYear: "",
    }
    return obj;
}

const workHistoryObject = () => {
    const obj = {
        id: crypto.randomUUID(),
        companyName: "",
        position: "",
        dateStarted: "",
        dateEnded: "",
    }
    return obj;
}

const userDetails = {
    fullName: "",
    email: "",
    phone: "",
    city: "",
    state: "",
};

const formatDate = (date) => {
    const dateObj = new Date(date);
    console.log(dateObj);
    return dateObj.getFullYear() ? format(dateObj, "MMM d, yyyy") : format(dateObj, "MMM d");
}

export {
    setData,
    getUserDetails,
    getEducation,
    getWorkHistory,
    educationObject,
    workHistoryObject,
    formatDate,
}