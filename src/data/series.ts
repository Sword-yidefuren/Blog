export interface SeriesItem {
	slug: string;
	title: string;
	intro: string;
	postIds: string[];
}

/**
 * 人工策展专题：选篇、排序与导语独立于自动标签。
 */
export const SERIES: SeriesItem[] = [
	{
		slug: 'ai-journey',
		title: '我的 AI 折腾史',
		intro: '从一只住在电脑里的 QQ 机器人开始，到写进工作流的顺手方法，再到跟各大模型斗智斗勇——这是我把 AI 当成日常搭档的折腾记录。',
		postIds: ['2026-11-03', '2026-11-05', '2026-11-12', '2026-12-10'],
	},
	{
		slug: 'student-to-worker',
		title: '从学生到打工人',
		intro: '大二学生的四年倒推、找实习时的碰壁与拿到 offer、以及真正进公司以后学到的第一课。',
		postIds: ['2026-10-28', '2026-9-16', '2026-12-07'],
	},
	{
		slug: 'inner-world',
		title: '大学生的精神世界',
		intro: '不写代码的时候，那些突然涌上来的情绪、季节更替的走神，和偶尔对自己说的话。',
		postIds: ['2026-11-01', '2026-11-09', '2026-12-14'],
	},
];
