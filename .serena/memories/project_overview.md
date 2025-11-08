# プロジェクト概要

## プロジェクト名
waku-kusatsu

## 目的
React Tokyoコミュニティのタスク管理アプリケーション
- GitHubの代替として、Discord連携による効果的な通知システムを提供
- 約20名のコミュニティ運営メンバーが使用
- イベント運営、Webサイト更新、その他コミュニティ運用タスクの管理

## 技術スタック
- **Framework**: Waku (React-based meta-framework)
- **Runtime**: Bunjs (package.json、bun.lock使用)
- **言語**: TypeScript (strict設定)
- **UI**: Tailwind CSS + Yamada UI予定
- **ビルドツール**: Vite
- **React**: v19.2.0 (React Compiler使用)

## 主要な特徴
- React Server Componentsサポート
- TypeScript strict mode
- Tailwind CSS統合
- React Compilerによる最適化
- ES Modules使用

## 現在の状態
- 基本的なWakuプロジェクト構造
- 初期コンポーネント（Counter, Header, Footer）
- ページルーティング設定済み
- CLAUDE.mdに詳細仕様が文書化済み