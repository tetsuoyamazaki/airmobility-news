import fs from 'fs';
import path from 'path';

const BASE_URL = 'https://airmobility.jp';

export default function sitemap() {
  const postsDir = path.join(process.cwd(), 'posts');

  // posts/ 配下の .md を全部読み、ファイル名の先頭 YYYY-MM-DD を lastModified に使う
  let postEntries = [];
  try {
    const files = fs.readdirSync(postsDir).filter((f) => f.endsWith('.md'));
    postEntries = files.map((file) => {
      const slug = file.replace(/\.md$/, '');
      // ファイル名先頭の YYYY-MM-DD を取り出す（無ければ今日）
      const m = slug.match(/^(\d{4}-\d{2}-\d{2})/);
      const lastModified = m ? new Date(m[1]) : new Date();
      return {
        url: `${BASE_URL}/posts/${slug}`,
        lastModified,
        changeFrequency: 'monthly',
        priority: 0.7,
      };
    });
  } catch (e) {
    postEntries = [];
  }

  // 記事の中で最も新しい日付を、トップ/コラム一覧の lastModified に使う
  const latest =
    postEntries.length > 0
      ? postEntries
          .map((p) => p.lastModified)
          .reduce((a, b) => (a > b ? a : b))
      : new Date();

  return [
    {
      url: BASE_URL,
      lastModified: latest,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/column`,
      lastModified: latest,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...postEntries,
  ];
}
