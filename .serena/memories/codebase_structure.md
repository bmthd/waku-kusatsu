# コードベース構造

## ディレクトリ構成
```
waku-kusatsu/
├── src/
│   ├── components/          # React コンポーネント
│   │   ├── counter.tsx     # カウンターコンポーネント
│   │   ├── header.tsx      # ヘッダーコンポーネント
│   │   └── footer.tsx      # フッターコンポーネント
│   ├── pages/              # ページコンポーネント
│   │   ├── index.tsx       # ホームページ
│   │   ├── about.tsx       # aboutページ
│   │   ├── _layout.tsx     # レイアウトコンポーネント
│   │   └── pages.gen.ts    # 自動生成ルーティング
│   └── styles.css          # グローバルスタイル
├── public/                 # 静的ファイル
├── node_modules/           # 依存関係
├── .serena/               # Serena設定
└── 設定ファイル群
```

## ファイル命名規則
- **Components**: PascalCase (Counter, Header)
- **Pages**: kebab-case files, PascalCase exports
- **Types**: TypeScript interfaces/types

## ページルーティング
- Wakuの自動ルーティング使用
- pages.gen.tsで管理
- _layout.tsxでレイアウト定義

## コンポーネント構造
- 関数コンポーネント
- TypeScript型定義
- React Server Components対応

## 現在実装済み
- 基本的なページ構造
- コンポーネントベース設計
- TypeScript型安全性
- Tailwind CSSスタイリング準備

## 今後実装予定（CLAUDE.md参照）
- タスク管理機能
- Discord連携
- カンバンボード
- Yamada UI統合