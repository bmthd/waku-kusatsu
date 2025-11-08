# コードスタイル・規約

## TypeScript設定
- **Strict Mode**: 有効
- **Type Safety**: 
  - exactOptionalPropertyTypes
  - noUncheckedIndexedAccess
  - isolatedModules

## React規約

### コンポーネント定義
- **関数コンポーネント**優先
- **TypeScript**型定義必須
- **React 19**新機能活用
- **React Server Components**対応

### ファイル命名
- **Components**: PascalCase.tsx (Counter.tsx)
- **Pages**: kebab-case.tsx (about.tsx)
- **Utils**: camelCase.ts

### インポート順序
1. React関連
2. 外部ライブラリ
3. 内部コンポーネント
4. 型定義
5. スタイル

## スタイリング規約

### Tailwind CSS
- **Utility-first**アプローチ
- **Responsive Design**: モバイルファースト
- **カスタムクラス**: 最小限

### Yamada UI統合（予定）
- **Design System**: 一貫性重視
- **Accessibility**: WCAG準拠
- **Theme**: カスタマイズ可能

## フォルダ構成規約

### Components
- **Single Responsibility**: 1コンポーネント1ファイル
- **Props Interface**: 明示的な型定義
- **Export**: Named export推奨

### Pages
- **Auto-routing**: Wakuのルーティング活用
- **Layout**: _layout.tsxで共通レイアウト
- **Data Fetching**: Server Components活用

## コード品質

### 現在未設定（今後追加推奨）
- **ESLint**: @typescript-eslint/recommended
- **Prettier**: フォーマット自動化
- **Husky**: pre-commit hooks
- **lint-staged**: ステージングファイルのみ

### 推奨プラクティス
- **Error Boundaries**: エラーハンドリング
- **Loading States**: ローディング状態管理
- **Type Guards**: ランタイム型チェック
- **Custom Hooks**: ロジック再利用