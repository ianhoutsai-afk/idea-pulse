import { Idea } from '../types';

const now = Date.now();
const hour = 60 * 60 * 1000;
const day = 24 * hour;

export const SEED_IDEAS: Idea[] = [
  {
    id: 'idea-1',
    title: '新增深色模式自動切換與護眼配色',
    description:
      '希望網站可以依據系統設定自動切換淺色與深色主題，晚上瀏覽投票跟留言時眼睛比較不會累，也可以加上手動切換按鈕方便測試不同視覺風格。',
    category: '設計優化',
    status: '已實現',
    author: '怡君',
    votes: 42,
    createdAt: now - 5 * day,
    comments: [
      {
        id: 'c-101',
        author: '冠宇',
        stance: '支持',
        content: '非常需要！深夜看網頁時純白背景太刺眼了，支援系統跟隨會很貼心。',
        createdAt: now - 4 * day,
        likes: 9,
      },
      {
        id: 'c-102',
        author: '佩珊',
        stance: '建議',
        content: '深色模式下按鈕跟標籤的對比度要稍微提高，字才不會太暗看不清楚。',
        createdAt: now - 3 * day,
        likes: 6,
      },
    ],
  },
  {
    id: 'idea-2',
    title: '每週精選高票點子週報與進度追蹤',
    description:
      '當大家提出很多想法後，很希望有一個「本週熱門 TOP 3」摘要區，讓剛進來的新朋友能快速看到大家最關心什麼，也能追蹤已經進入開發規劃的提案進度。',
    category: '功能許願',
    status: '規劃中',
    author: '哲瑋',
    votes: 35,
    createdAt: now - 3 * day,
    comments: [
      {
        id: 'c-201',
        author: '宗翰',
        stance: '支持',
        content: '有明確的進度標籤（例如規劃中、已實現）真的會讓大家更有動力提案！',
        createdAt: now - 2 * day,
        likes: 11,
      },
      {
        id: 'c-202',
        author: '雅婷',
        stance: '疑問',
        content: '如果同一個點子被重複提出，會合併計算票數嗎？',
        createdAt: now - 30 * hour,
        likes: 4,
      },
    ],
  },
  {
    id: 'idea-3',
    title: '舉辦月度線上腦力激盪黑客松',
    description:
      '每個月選出票數最高的一到兩個社群點子，號召有興趣的夥伴在週末一起用兩天時間做出最小可行原型（MVP），並公開展示成果。',
    category: '活動企劃',
    status: '評估中',
    author: '子晴',
    votes: 28,
    createdAt: now - 2 * day,
    comments: [
      {
        id: 'c-301',
        author: '家豪',
        stance: '支持',
        content: '這個超棒！把好點子真的做出來比純討論更有成就感。',
        createdAt: now - 28 * hour,
        likes: 7,
      },
      {
        id: 'c-302',
        author: '思穎',
        stance: '顧慮',
        content: '兩天時間可能比較趕，建議可以先以 1 週的輕量挑戰賽試辦看看。',
        createdAt: now - 16 * hour,
        likes: 5,
      },
    ],
  },
  {
    id: 'idea-4',
    title: '支援匯出投票結果為 JSON / 分享清單',
    description:
      '開會討論時經常需要把目前整理好的點子和投票數帶到簡報或團隊文件裡，如果能一鍵匯出目前的提案與留言紀錄會非常方便。',
    category: '功能許願',
    status: '收集意見中',
    author: '柏翰',
    votes: 19,
    createdAt: now - 18 * hour,
    comments: [
      {
        id: 'c-401',
        author: '佳穎',
        stance: '建議',
        content: '右上角如果有匯出/匯入按鈕，跨裝置整理資料也方便很多。',
        createdAt: now - 10 * hour,
        likes: 3,
      },
    ],
  },
  {
    id: 'idea-5',
    title: '留言區加入「立場標籤」讓正反意見更一目了然',
    description:
      '大家在表達意見時，有時候只是單純支持、有時候是提出修改建議或風險顧慮。如果有明確的立場標籤，閱讀討論串時不用每則從頭猜語氣。',
    category: '設計優化',
    status: '已實現',
    author: '彥廷',
    votes: 24,
    createdAt: now - 12 * hour,
    comments: [
      {
        id: 'c-501',
        author: '詩涵',
        stance: '支持',
        content: '這設計很實用，特別是在評估複雜提案的時候能快速聚焦正反面看法！',
        createdAt: now - 5 * hour,
        likes: 6,
      },
    ],
  },
];
