import { Temporal } from "@js-temporal/polyfill";

/**
 * 使用 Temporal API 格式化时间戳
 * @param {number} time - 时间戳（毫秒）
 * @param {string} [format="YYYY-MM-DD HH:mm:ss"] - 格式字符串
 * @returns {string} 格式化后的时间
 */
export function getFormattedTime(time: number, format: string = "YYYY-MM-DD HH:mm:ss"): string {
    
    // 检查 Temporal 是否可用（兼容性回退）
    if (typeof Temporal === 'undefined') {
        throw new Error('Temporal API is not available. Use polyfill or modern JavaScript environment.');
    }

    // 将时间戳转换为 Temporal.Instant -> Temporal.ZonedDateTime
    const instant = Temporal.Instant.fromEpochMilliseconds(time);
    const zonedDateTime = instant.toZonedDateTimeISO(Temporal.Now.timeZoneId());

    // 定义格式映射（Temporal 原生无直接格式化，需手动处理）
    const formatMap: Record<string, string> = {
        'YYYY': zonedDateTime.year.toString().padStart(4, '0'),
        'MM': zonedDateTime.month.toString().padStart(2, '0'),
        'DD': zonedDateTime.day.toString().padStart(2, '0'),
        'HH': zonedDateTime.hour.toString().padStart(2, '0'),
        'mm': zonedDateTime.minute.toString().padStart(2, '0'),
        'ss': zonedDateTime.second.toString().padStart(2, '0'),
    };

    // 替换格式字符串中的占位符
    return format.replace(
        /YYYY|MM|DD|HH|mm|ss/g,
        (match) => formatMap[match] || match
    );
}