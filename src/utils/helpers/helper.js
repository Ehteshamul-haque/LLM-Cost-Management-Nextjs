import moment from "moment";

function checkRequestMethod(req) {
    let methods = {
        GET: "GET",
        POST: "POST",
        PUT: "PUT",
        DELETE: "DELETE",
    };
    return methods[req.method] || methods["GET"];
}

function capitalizeWords(str) {
    if (typeof str !== 'string' || !str) {
        return str; // Return original value if not a string or falsy
    }
    return str
        .split(" ")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

export const generateBreadcrumbs = (path) => {
    const parts = path.split("/").filter((part) => part);
    return parts?.map((part, index) => ({
        title: part.charAt(0).toUpperCase() + part.slice(1),
        href: "/" + parts.slice(0, index + 1).join("/"),
    }));
};

function getDateRange(filterValue) {
    let startDate, endDate;

    switch (filterValue) {
        case 1: // Today
            startDate = moment().startOf("day");
            endDate = moment().endOf("day");
            break;
        case 2: // Yesterday
            startDate = moment().subtract(1, "day").startOf("day");
            endDate = moment().subtract(1, "day").endOf("day");
            break;
        case 7: // Last 7 days including today
            startDate = moment().subtract(6, "days").startOf("day");
            endDate = moment().endOf("day");
            break;
        case 30: // Last 30 days
            startDate = moment().subtract(filterValue - 1, "days").startOf("day");
            endDate = moment().endOf("day");
            break;
        case "thisMonth":
            startDate = moment().startOf("month");
            endDate = moment().endOf("month");
            break;
        case "lastMonth":
            startDate = moment().subtract(1, "month").startOf("month");
            endDate = moment().subtract(1, "month").endOf("month");
            break;
        default:
            throw new Error("Invalid date range value");
    }

    return { startDate: startDate.toDate(), endDate: endDate.toDate() };
}


export { checkRequestMethod, capitalizeWords, getDateRange };
