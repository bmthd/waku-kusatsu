# 推奨コマンド

## 開発コマンド

### プロジェクト起動・開発
```bash
# 開発サーバー起動
bun run dev

# プロダクションビルド
bun run build

# プロダクションサーバー起動
bun run start
```

### パッケージ管理
```bash
# 依存関係インストール
bun install

# パッケージ追加
bun add <package-name>

# 開発依存関係追加
bun add -d <package-name>

# パッケージ削除
bun remove <package-name>
```

### Yamada UI関連
```bash
# Yamada UI CLIコマンド（追加予定）
bunx yamada-ui add <component>
```

## 品質チェックコマンド

### TypeScript
```bash
# 型チェック
bunx tsc --noEmit

# 設定確認
bunx tsc --showConfig
```

### リンティング・フォーマット
注意: 現在lint/formatコマンドは未設定
今後追加推奨:
- ESLint
- Prettier
- Biome

## Git操作
```bash
# 基本的なGit操作
git status
git add .
git commit -m "message"
git push
```

## システムコマンド（Linux）
```bash
# ファイル操作
ls -la
find . -name "*.tsx"
grep -r "pattern" src/

# プロセス管理
ps aux | grep node
kill <pid>

# ディスク使用量
du -sh node_modules/
```

## 開発サーバー情報
- **Dev URL**: http://localhost:3000 (通常)
- **Hot Reload**: 自動
- **TypeScript**: リアルタイム型チェック