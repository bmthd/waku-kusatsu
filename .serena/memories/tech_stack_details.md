# 技術スタック詳細

## コアフレームワーク
- **Waku**: 0.27.0 - React-based meta-framework
- **React**: 19.2.0 (React Server Components対応)
- **TypeScript**: 5.9.3

## 開発環境
- **Runtime**: Bun (package manager & runtime)
- **Build Tool**: Vite
- **Hot Reload**: Waku dev server

## スタイリング
- **CSS Framework**: Tailwind CSS 4.1.16
- **Vite Plugin**: @tailwindcss/vite
- **UI Library**: Yamada UI (予定、CLI追加済み)

## コンパイラ・最適化
- **React Compiler**: babel-plugin-react-compiler 1.0.0
- **Babel**: @vitejs/plugin-react経由

## TypeScript設定
- Strict mode有効
- ESNext target
- bundler moduleResolution
- exactOptionalPropertyTypes
- noUncheckedIndexedAccess

## 依存関係管理
- **Lock File**: bun.lock
- **Type Definitions**: @types/react, @types/react-dom

## ビルド成果物
- **Development**: `bun run dev`
- **Production Build**: `bun run build`
- **Start**: `bun run start`