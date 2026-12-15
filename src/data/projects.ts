export interface ProjectItem {
	title: string;
	category: 'solo' | 'collab';
	role: string;
	summary: string;
	repo: string;
	fallbackLang: string;
	fallbackStars: number;
	fallbackUpdated: string;
	articleHref?: string;
	articleLabel?: string;
}

export interface ProjectWithMeta extends ProjectItem {
	lang: string;
	stars: number;
	updated: string;
	repoUrl: string;
}

export const PROJECTS: ProjectItem[] = [
	{
		title: '简账（jianzhang）',
		category: 'solo',
		role: '独立开发',
		summary: '本地优先的中文记账本，基于 Flutter + SQLite，支持一句话自然语言记账与微信 / 支付宝账单导入。',
		repo: 'Sword-yidefuren/jianzhang',
		fallbackLang: 'Dart',
		fallbackStars: 1,
		fallbackUpdated: '2026-12',
	},
	{
		title: '大肥鱼（MY_FISH）',
		category: 'solo',
		role: '独立开发',
		summary: '住在本地电脑里的 DeepSeek QQ 机器人，设计了人格设定、上下文记忆与主动发消息机制。',
		repo: 'Sword-yidefuren/MY_FISH',
		fallbackLang: 'Python',
		fallbackStars: 0,
		fallbackUpdated: '2026-11',
		articleHref: '/blog/2026-11-03/',
		articleLabel: '蓝色大肥鱼',
	},
	{
		title: 'Sword 的桃源（本博客）',
		category: 'solo',
		role: '独立开发',
		summary: '基于 Astro 7 + Cloudflare Pages + D1 的个人静态博客，自己设计了深浅色主题、阅读统计与 24 节气/节日形象系统。',
		repo: 'Sword-yidefuren/Blog',
		fallbackLang: 'Astro',
		fallbackStars: 0,
		fallbackUpdated: '2026-12',
		articleHref: '/blog/2026-10-27/',
		articleLabel: '搭建记录',
	},
	{
		title: '看得见的声音',
		category: 'collab',
		role: '负责前端',
		summary: '声音可视化学习项目，在团队协作中主要负责前端页面与交互实现。',
		repo: 'teke123/sound-visualizer-learning-',
		fallbackLang: 'Python',
		fallbackStars: 6,
		fallbackUpdated: '2026-12',
	},
];

export async function fetchProjectMeta(project: ProjectItem): Promise<ProjectWithMeta> {
	const repoUrl = `https://github.com/${project.repo}`;
	try {
		const res = await fetch(`https://api.github.com/repos/${project.repo}`, {
			headers: { 'User-Agent': 'sword-blog-build' },
			signal: AbortSignal.timeout(3500),
		});
		if (!res.ok) throw new Error(`HTTP ${res.status}`);
		const data = (await res.json()) as {
			language?: string | null;
			stargazers_count?: number;
			pushed_at?: string;
		};
		return {
			...project,
			lang: data.language || project.fallbackLang,
			stars: typeof data.stargazers_count === 'number' ? data.stargazers_count : project.fallbackStars,
			updated: data.pushed_at ? data.pushed_at.slice(0, 7) : project.fallbackUpdated,
			repoUrl,
		};
	} catch {
		return {
			...project,
			lang: project.fallbackLang,
			stars: project.fallbackStars,
			updated: project.fallbackUpdated,
			repoUrl,
		};
	}
}
