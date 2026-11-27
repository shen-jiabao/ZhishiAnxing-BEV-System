type Type = "default" | "day" | "month" | "year" | "hour" | "minute" | "second";

export const getTimeBefore = (inputTime: string, type: Type = "default"): string => {
    const now = new Date();
    const inputDate = new Date(inputTime);

    if (isNaN(inputDate.getTime())) {
        throw new Error('Invalid date format. Expected YYYY-MM-DD HH:mm:ss');
    }

    const diffInSeconds = Math.floor((now.getTime() - inputDate.getTime()) / 1000);
    const diffInMinutes = Math.floor(diffInSeconds / 60);
    const diffInHours = Math.floor(diffInMinutes / 60);
    const diffInDays = Math.floor(diffInHours / 24);
    const diffInMonths = Math.floor(diffInDays / 30);
    const diffInYears = Math.floor(diffInMonths / 12);

    switch (type) {
        case "default":
            if (diffInSeconds < 15) {
                return '刚刚';
            } else if (diffInSeconds < 30 && diffInSeconds >= 15) {
                return `${diffInSeconds - 15}秒前`;
            } else if (diffInMinutes < 30) {
                return '半小时前';
            } else if (diffInMinutes < 60) {
                return `${diffInMinutes}分钟前`;
            } else if (diffInHours < 24) {
                if (diffInHours === 1) return '1小时前';
                return `${diffInHours}小时前`;
            } else if (diffInDays < 30) {
                if (diffInDays === 1) return '昨天';
                return `${diffInDays}天前`;
            } else if (diffInMonths < 12) {
                if (diffInMonths === 1) return '1个月前';
                if (diffInMonths === 6) return '半年前';
                return `${diffInMonths}个月前`;
            } else {
                if (diffInYears === 1) return '1年前';
                return `${diffInYears}年前`;
            }
        case "day":
            if (diffInDays < 1) {
                return "今天";
            } else if (diffInDays < 2) {
                return "昨天";
            } else {
                return `${diffInDays}天前`;
            }
        case "month":
            if (diffInMonths < 1) {
                return "这个月";
            } else if (diffInMonths < 2) {
                return "上个月";
            } else {
                return `${diffInMonths}个月前`;
            }
        case "year":
            if (diffInYears < 1) {
                return "今年";
            } else if (diffInYears < 2) {
                return "去年";
            } else {
                return `${diffInYears}年前`;
            }
        case "hour":
            if (diffInHours < 1) {
                return "1小时内";
            } else {
                return `${diffInHours}小时前`;
            }
        case "minute":
            if (diffInMinutes < 1) {
                return "1分钟内";
            } else {
                return `${diffInMinutes}分钟前`;
            }
        case "second":
            if (diffInSeconds < 1) {
                return "1秒内";
            } else {
                return `${diffInSeconds}秒前`;
            }
        default:
            throw new Error("Invalid type");
    }
}