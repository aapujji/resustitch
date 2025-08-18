import { format, isValid } from "date-fns";

const setData = (key, data) => {
    localStorage.setItem(key, JSON.stringify(data));
}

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
    return educationData ? educationData : [];
}

const getWorkHistory = () => {
    const workHistoryData = getData("workHistoryData");
    return workHistoryData ? workHistoryData : [];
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
        responsibilities: [],
        dateStarted: "",
        dateEnded: "",
    }
    return obj;
}

const responsibilityObject = () => {
    const obj = {
        id: crypto.randomUUID(),
        content: "",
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
    const dateObj = new Date(date + "T00:00:00-05:00");
    return isValid(dateObj) ? dateObj.getFullYear() ? format(dateObj, "MMM d, yyyy") : format(dateObj, "MMM d") : false;
}

const formatPhoneNumber = (number) => {
    return `(${number.slice(0,3)}) ${number.slice(3,6)} ${number.slice(6)}`;
}

export {
    setData,
    getUserDetails,
    getEducation,
    getWorkHistory,
    educationObject,
    workHistoryObject,
    responsibilityObject,
    formatDate,
    formatPhoneNumber,
}