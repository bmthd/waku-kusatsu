# Claude Code 開発ガイドライン

## AI原則

### タスク完了時の作業

必ず`bun run prevalidate`と`bun run validate`を実行し、これが成功することを確認する。
これには以下が含まれる：
- Lintチェック
- フォーマットチェック
- 型チェック
もし`bun run validate`が失敗した場合、エラーメッセージに従ってコードを修正し、再度`bun run validate`を実行する。

### 原則の読み上げ

タスク開始時にこの原則の内容を改変せずそのまま出力すること。

## プロジェクトについて

React Tokyoコミュニティ（約20名）の運営タスクを管理するWebアプリケーション。
GitHub Issuesの代替として、Discord連携により効果的な通知・承認フローを実現する。

### 課題と目標
- **現在の課題**: GitHub Issuesに気づかない、見てもらえない
- **目標**: Discord通知により確実にタスクに気づけるシステム
- **対象**: イベント運営、Webサイト更新、その他コミュニティ運用タスク

## 機能要件

### 1. ユーザー管理・権限
- **運営メンバー**: 約20名
- **承認者**: Daishi Kato, Teruhisa（最終レビュー・承認権限）
- **一般メンバー**: レビュー可能、タスク作成・実行

### 2. タスク管理
#### タスクの基本項目
- タイトル（必須）
- 説明
- 担当者
- カテゴリ（イベント/Web更新/その他）
- 優先度（高/中/低）
- 期限
- ステータス（作成/進行中/レビュー中/承認待ち/完了）
- 作成者
- 承認者

#### ワークフロー
1. **タスク作成** → 担当者アサイン
2. **進行中** → 作業実施
3. **レビュー依頼** → メンバーレビュー
4. **承認待ち** → Daishi/Teruhisa承認
5. **完了**

### 3. Discord連携
#### 通知対象の定数定義
```javascript
const DISCORD_ROLES = {
  EVENT_TEAM: '@イベント担当',
  WEB_TEAM: '@Web担当', 
  CONTENT_TEAM: '@コンテンツ担当',
  ALL_MEMBERS: '@運営メンバー',
  APPROVERS: '@承認者'
};
```

#### 通知ルール（デフォルト設定）
- **タスク作成**: 担当者 + カテゴリ対応ロール
- **レビュー依頼**: 全メンバー
- **承認待ち**: 承認者（@Daishi @Teruhisa）
- **緊急タスク**: 全メンバー
- **期限24時間前**: 担当者 + 承認者
- **期限超過**: 担当者 + 承認者 + 全メンバー

#### カスタム通知設定
- 通知の粒度を選択可能（担当者のみ/関係者/全員）
- 期限通知のON/OFF
- 緊急度による通知先変更

### 4. UI/UX
#### メイン画面
- **カンバンボード**: ステータス別列表示（作成/進行中/レビュー中/承認待ち/完了）
- **タスク一覧**: リスト表示（切り替え可能）
- フィルタ機能（ステータス/担当者/カテゴリ/期限）
- ソート機能（作成日/期限/優先度）
- ドラッグ&ドロップによるステータス変更

#### タスク詳細
- 作業履歴・コメント機能
- ファイル添付
- レビューコメント
- 承認ボタン

#### ダッシュボード
- 自分のタスク一覧
- 承認待ちタスク（承認者用）
- 期限が近いタスク
- 統計情報

## 技術要件

## Yamada UIについて

Yamada UIのコンポーネントが~/uiから再エクスポートされています。
全てのコンポーネントはここから使用すること。
また、ユーティリティについてもここから使用できます。

例:
```tsx
import { Button, Card, useDisclosure, useWindowEvent } from "~/ui";
```

詳細なドキュメントを確認する場合は、[Yamada UIのドキュメント](https://yamada-ui.com/)を参照してください。
lucideアイコンは同名のものが`~/ui`からエクスポートされています。
suffix無しでは使用できないので、`ActivityIcon`のように必ずsuffixを付けてください。

ほとんどのコンポーネントはnamespaceがexportされており、以下のように使用します。
```tsx
import { Card } from "~/ui";

function MyComponent() {
  return (
    <Card.Root>
      <Card.Header>Header</Card.Header>
      <Card.Body>Body</Card.Body>
      <Card.Footer>Footer</Card.Footer>
    </Card.Root>
  );
}
```

## 技術要件

### フロントエンド
- **Framework**: Waku (React-based meta-framework)
- **Runtime**: Bun
- **状態管理**: Context API or Zustand
- **UI Library**: Yamada UI
- **カンバンボード**: @dnd-kit/core, @dnd-kit/sortable
- **通知**: Yamada UI Toast

### バックエンド
- **API**: Next.js API Routes or Express
- **Database**: SQLite（開発）→ PostgreSQL（本番）
- **認証**: NextAuth.js

### 外部連携
- **Discord API**: Webhook通知
- **File Storage**: ローカル or AWS S3

## データベース設計

### Users
- id, name, discord_id, role, email, created_at

### Tasks  
- id, title, description, category, priority, status, assignee_id, creator_id, due_date, created_at, updated_at

### Comments
- id, task_id, user_id, content, created_at

### Notifications
- id, task_id, user_id, type, sent_at, discord_message_id

## 開発計画

### Phase 1: 基本機能
- ユーザー管理・認証
- タスクCRUD
- 基本的なワークフロー

### Phase 2: Discord連携
- Webhook設定
- 通知機能実装
- カスタム通知設定

### Phase 3: 高度な機能
- ファイル添付
- 統計・分析機能
- モバイル対応

## 開発について

- YamadaUIの設計を尊重してください。
具体的には、bool値は`isOpen`や`isDisabled`のように`is`で始まる名前にしないでください。
HTMLに習い、`disabled`や`open`のように命名してください。

&&演算子を使用して条件付きレンダリングを行わないでください。
代わりに三項演算子を使用してください。
```tsx
open ? <Box /> : null
```

- Linkコンポーネントの使い分け
  - TextLinkまたはButtonLinkを使用してください。
  - 独自のスタイルのリンク: `<Box as={Link}>`のようにas Propを使用してください。 
    Linkは`waku/router`からインポートしてください。

## 禁則事項
- コメントや不要なコードは残さないこと。
  情報を残す必要がある場合は.claude/配下にドキュメントを作成してください。
- `<div>`などの生のHTML要素を直接使用しないこと。
  代わりに<Box>や、<Flex>などのYamada UIコンポーネントを使用してください。
  要素を変更したい場合は`as`propsが利用できます。

- classNameは指定できません。
  スタイルのカスタマイズは必ずYamada UIのStyle Propを使用してください。
- devコマンドは実行しないでください。
  開発者がdevを立ち上げずに開発を始めることは基本的にありません。

## 運用要件
- **デプロイ**: Vercel or AWS
- **監視**: エラーログ、利用状況
- **バックアップ**: 日次データバックアップ
- **メンテナンス**: アップデート・セキュリティ対応

---
**最終更新**: 2025-11-08
**作成者**: Claude Code
**承認者**: 未定