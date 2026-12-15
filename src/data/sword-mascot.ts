export interface MascotEntry {
	key: string;
	alt: string;
}

/**
 * 手动指定当天形象（最高优先级）；平时保持 null，按北京时间自动切换。
 * 可选值如：'default' | 'winter' | 'christmas' | 'semester' | 'exam' | 'whale' 等。
 */
export const MANUAL_OVERRIDE: string | null = null;

export const MASCOT_META: Record<string, string> = {
	default: 'Sword 的线条小人',
	spring: 'Sword 的线条小人（春天举着大叶子挡雨）',
	summer: 'Sword 的线条小人（夏天吹着小风扇）',
	autumn: 'Sword 的线条小人（秋天头顶落了片叶子）',
	winter: 'Sword 的线条小人（冬天捧着青色马克杯暖手）',
	'new-year': 'Sword 的线条小人（元旦拉响小礼炮）',
	eve: 'Sword 的线条小人（除夕端着一盘饺子）',
	'spring-festival': 'Sword 的线条小人（春节拱手拜年）',
	lantern: 'Sword 的线条小人（元宵提着小红灯笼）',
	valentine: 'Sword 的线条小人（情人节背后藏着一朵小红花）',
	qingming: 'Sword 的线条小人（清明握着一小枝新柳）',
	labour: 'Sword 的线条小人（劳动节合上电脑挥手）',
	children: 'Sword 的线条小人（儿童节手指顶着小黄鸭）',
	'dragon-boat': 'Sword 的线条小人（端午托着绿粽子）',
	qixi: 'Sword 的线条小人（七夕看着两手间的红线）',
	'mid-autumn': 'Sword 的线条小人（中秋举着弯弯的月饼）',
	'national-day': 'Sword 的线条小人（国庆背着旅行包举车票）',
	halloween: 'Sword 的线条小人（万圣节头顶小南瓜）',
	'winter-solstice': 'Sword 的线条小人（冬至捧着大汤圆）',
	christmas: 'Sword 的线条小人（圣诞戴着红帽子）',
	semester: 'Sword 的线条小人（开学抱着一摞书）',
	exam: 'Sword 的线条小人（期末拿着复习本和铅笔）',
	anniversary: 'Sword 的线条小人（博客周年托着小蛋糕）',
	whale: 'Sword 的线条小人（抱着蓝色大肥鱼抱枕）',
};

// 固定公历节日（MM-DD）
export const FIXED_HOLIDAYS: Record<string, string> = {
	'01-01': 'new-year',
	'02-14': 'valentine',
	'05-01': 'labour',
	'06-01': 'children',
	'09-14': 'anniversary',
	'10-01': 'national-day',
	'10-31': 'halloween',
	'12-24': 'christmas',
	'12-25': 'christmas',
};

// 农历节日与节气（每年按公历日期填入 YYYY-MM-DD）
export const DATED_HOLIDAYS: Record<string, string> = {
	'2026-12-21': 'winter-solstice',
	'2027-02-05': 'eve',
	'2027-02-06': 'spring-festival',
	'2027-02-07': 'spring-festival',
	'2027-02-08': 'spring-festival',
	'2027-02-09': 'spring-festival',
	'2027-02-10': 'spring-festival',
	'2027-02-11': 'spring-festival',
	'2027-02-12': 'spring-festival',
	'2027-02-20': 'lantern',
	'2027-04-05': 'qingming',
	'2027-06-09': 'dragon-boat',
	'2027-08-08': 'qixi',
	'2027-09-15': 'mid-autumn',
	'2027-12-22': 'winter-solstice',
};

export function getBeijingYmd(date = new Date()): string {
	return new Intl.DateTimeFormat('en-CA', {
		timeZone: 'Asia/Shanghai',
		year: 'numeric',
		month: '2-digit',
		day: '2-digit',
	}).format(date);
}

export function resolveMascot(date = new Date(), override: string | null = MANUAL_OVERRIDE): MascotEntry {
	let key: string | undefined;

	if (override && MASCOT_META[override]) {
		key = override;
	} else {
		const ymd = getBeijingYmd(date);
		const mmdd = ymd.slice(5);
		const month = Number(ymd.slice(5, 7));

		key =
			DATED_HOLIDAYS[ymd] ??
			FIXED_HOLIDAYS[mmdd] ??
			(month >= 3 && month <= 5
				? 'spring'
				: month >= 6 && month <= 8
					? 'summer'
					: month >= 9 && month <= 11
						? 'autumn'
						: 'winter');
	}

	if (!key || !MASCOT_META[key]) {
		key = 'default';
	}

	return {
		key,
		alt: MASCOT_META[key],
	};
}
