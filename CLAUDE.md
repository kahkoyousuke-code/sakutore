# サクトレ（sakutore）

「サクッとトレーニングメニュー作成」。質問に答えるとAIが今日1回分の筋トレメニューを作る無料Webアプリ＋筋トレ情報メディア。

- 本番: https://sakutore.jp （Vercel / mainブランチは `master`）
- 姉妹サービス: サクメシ（食事）/ サクサプ（サプリ診断）。3サイトで相互リンクして権威性を補い合っている
- 運営者: motsu（`src/lib/author.ts` が単一ソース）

## このサイトのゴール

**月5,000円のマネタイズ。** 収益はGoogle AdSense＋A8（RIZAP）＋Amazonアソシエイト。

**中間目標（2026-12-12 決定）**：2026-11時点で月約400PV・収益ほぼ0円のため、5,000円の手前に段階を置く。いまどの段階かを確かめてから施策を選ぶ。

| 段階 | 目標 | 意味・目安 |
|---|---|---|
| 1 | 最初の1件の成果（RIZAP成約・Amazon売上など、金額は問わない） | 収益導線が実際に動くことの確認 |
| 2 | 月1,000PV | アフィリ追加・GA4での導線判定を始める基準（従来の方針と同じ） |
| 3 | 月1,000円 | 月3,000〜5,000PVが目安。AdSense再申請（28日 表示2,000・クリック100）とも重なる |
| 4 | 月5,000円 | 最終ゴール（月1.2万PVが目安） |

到達時期は**未定**。サイト全体のPVは横ばい（28日で 406→381。2026-10-25〜11-21 と 11-08〜12-05）なので、2027年3月の判定で決め直す。Googleのクリックの伸びだけで時期を見積もらない（流入の17%しかない）。

**戦略（2026-12-12 決定）**：BIG3の重さの目安を調べる人を集め、器具の紹介から順に収益化する。月1,000PVまでは手間のほとんどを集客に使う。

1. **Bingで読まれているページを伸ばす**（最優先・まず `/rm-calculator`）。Bing Webmaster Tools の検索語を読んでから直す場所を決める
2. **Googleで7〜10位のページを上げる**（「big3 平均」など）
3. **新記事を週3本続ける**（クラウドの定期実行）。数より、勝てるBIG3の領域に絞る

- 直すのは1ページ3〜5か所まで。4週間おいて効果を見てから次を触る
- 判定：2026-12-20「big3 平均」の押し上げ／12-26 関連記事リンクと IndexNow → 1〜2月に直すページを2〜3本に絞る／2027年3月 月1,000PVに近づいたか。横ばいなら新記事を減らし、Bing向けのツール改善に寄せる
- 収益面は月1回、Amazonレポートの `sakutore-22` を見るだけにする
- やらない：Xでの拡散、埋め込みウィジェット、重量ごとのページ量産、食事・サプリの記事（姉妹サイトの担当）、月1,000PV前のアフィリ案件の追加

現状の最大のボトルネックは**PV不足、その正体は「載ってはいるがクリックされる位置にいない」こと**。
2026-09-20のSearch Console実測で、**インデックス未登録問題は解決済み**と確認した（登録済み41／未登録30だが内訳はリダイレクト16・canonical代替13・noindex1で、**「検出-インデックス未登録」と「クロール済み-未登録」は0本**＝登録すべきページは全部登録されている）。
数字の現在地は週あたり**表示538・クリック4・CTR 0.7%・平均16.1位**。つまり課題は発見されることではなく**順位とCTR**。
技術的なSEO（sitemap・canonical・内部リンク・noindex申告）はすでに整っており、**コードで直せる余地はほぼない**。
したがって「SEOのためにこれを直しましょう」系の提案をする前に、それが本当に順位／流入の増加につながるかを一度考えること。効くのは**①競合の手薄なクエリを取りにいく新規コンテンツ ②すでに1ページ目下段にいるページを上に押し込むこと**の2つ。

**何が効いて何が効かないかの実測（2026-09-20時点、squat-averageのみ2026-11-07に更新）**

| 施策 | 結果 |
|---|---|
| `/column/squat-average`（スポーク記事） | 公開直後の9/13〜9/21だけ `スクワット 平均` で10位前後に出たが、**9/22以降は表示0**（11/7確認）。titleを戻しても回復せず＝新着の一時ブーストだった。**公開2週間以内の順位で効く／効かないを判定しない。最低4週間見る** |
| `/column/bench-press-average`（同じ型） | 11日で50表示だが**24.7位**、11クエリに散って1つも上位なし。競合が強い領域＝効きにくい |
| `/weight-checker` に静的表を追加 | 9.0位で頭打ち。表示は増えたがクリックは出ていない |
| `/rm-calculator` に静的表を追加 | **95.9位**。勝てていない領域に表を足しても動かない、の実例 |
| ハブ＋スポーク構成のカニバリ | **起きていない**。ハブは「ビッグ3/big3」系、スポークは「スクワット○○」系でクエリが分離した |

## コマンド

```bash
npm run dev     # 開発サーバー (localhost:3000)
npm run build   # 本番ビルド。変更後は必ず通す
npm run lint    # ESLint
npm run seo:fetch   # Search Console から検索パフォーマンスを取得（.gsc/latest.json）
npm run seo:report  # 取得結果から「次にどこを直すか」の一覧を Markdown で出す
npm run indexnow -- /column/<slug>  # 本番反映後に Bing へ更新を通知（下の「Bing」節）
```

テストは無い。**変更の検証は `npm run build` が通ることと、dev serverでの目視**で行う。

## 技術スタック

Next.js 14 App Router / TypeScript / React 18 / Tailwind CSS 3.4 / Anthropic SDK（`claude-haiku-4-5-20251001`）。
サーバDBなし、ユーザーデータは**すべてブラウザの localStorage**（`src/lib/workoutLog.ts`, `trainingMemo.ts`, `menuHistory.ts`）。

## 数字とプロフィールの単一ソース

同じ問いに2つの答えを返すのはツール系サイトとして最悪。以下は共通モジュールを import して使い、ページ側にハードコードしない（どこで使っているかは grep で確認する）。

| モジュール | 何の単一ソースか |
|---|---|
| `src/lib/strengthStandards.ts` | BIG3の体重比・レベル定義・目標重量計算 |
| `src/lib/author.ts` | 運営者名・実績・SNS（E-E-A-T） |
| `src/lib/metadata.ts` | title/description/canonical/OGP（`pageMetadata()` 経由） |
| `src/lib/exercises.ts` | 種目の手順・フォーム注意点・コツ |
| `src/lib/bodyweightStandards.ts` | 自重種目の負荷（体重比）・回数目安・懸垂と腹筋の5段階 |
| `src/lib/fatConversion.ts` | 体脂肪1kg＝7,200kcalの換算 |
| `src/lib/recoveryStandards.ts` | 部位別の回復時間・筋肉痛（遅発性筋痛）の経過 |
| `src/lib/dumbbellStandards.ts` | ダンベル種目で扱う重さ（体重比・10回できる重さ） |
| `src/lib/dayOrder.ts` | 部位ごとの1日の種目の並べ方（胸・背中・脚・肩腕の日） |
| `src/lib/gear.ts` | Amazonで紹介する商品（ASIN・コメント・アソシエイトタグ） |

過去に記事とツールでスクワットの目安が105kg／87.5kgと食い違う事故があり、`strengthStandards.ts` に一元化して解消した。体脂肪の換算でも同じ事故があった（計算機が1g＝7kcal、記事が1kg＝7,200kcal）。記事に数字を書くときは、まず既存モジュールにあるか探し、なければモジュールに足してから使う。

1RM換算は Epley式（`1RM = weight × (1 + reps / 30)`、1repは例外でそのまま）。`/rm-calculator` と各記事で同じ式を使う。

ダンベルプレスの目安は `dumbbellStandards.ts` が `strengthStandards.ts` のベンチプレス体重比からEpley式で計算している。ベンチの目安を触るとダンベルの表も動くので、片方だけ直さないこと。

## コラム記事を追加するときの手順

既存記事を編集する前に `git status` とファイルの更新時刻を確認する。別セッションが編集中らしければ並行して編集せず報告する。

`src/app/column/<slug>/page.tsx` を作り、以下を**全部**やる。

1. `pageMetadata({ title, description, path })` で metadata をエクスポート（直書きしない）
2. `AuthorBox` を記事末尾に置く（全記事に設置済み。E-E-A-Tの一貫性のため例外を作らない）
3. `ShareButtons` を置く
4. **`src/lib/columns.ts` のリストに `href` / `title` / `description` を追記**（コラム一覧ページの単一ソース。忘れると内部リンクが張られず、Googleに発見されない）
4.5. **「合わせて読みたい」を置く**：`src/lib/relatedLinks.ts` の `RELATED` に `"<slug>": [3本]` を足し、記事の「まとめ」セクションの直前に `<RelatedLinks slug="<slug>" />` を置く（エントリが無いとビルドが止まる）。3本は「読み終えた人が次に持つ疑問」に答えるページを手で選ぶ。ツール（`/weight-checker` など）も選べる。関連の深い既存記事の3本に新記事を入れることも検討する
5. `src/app/sitemap.ts` は `src/app/column` を読んで自動生成するので**追記不要**。ただし **`src/lib/lastModified.ts` に `"/column/<slug>": "公開日"` を足す**（無いとビルドが止まる）。既存記事の本文・表・数字・リンクを変えたときも、そのページの日付だけを更新する。見た目だけの変更では動かさない。共通モジュールの数字を変えたら、数字が動いたページの日付を更新する（全ページに同じ日付を付けると、Googleが lastmod を信用しなくなる）
6. 悩み系（ダイエット・40代・リバウンド等）の記事なら `RizapCta`（`lead` propで記事ごとの導線文）をまとめ直後に置く。**あわせて `<PrNotice />` を「コラム」ラベルの直前に置く**（A8の規定でページ上部の広告表示が必要）。そのページの見出し・本文で「無料カウンセリング」を勧めない・「確実に」「最短で」などの断定をしない（RIZAPの掲載条件。詳細は `RizapCta.tsx` のコメント）
6.5. **図解を入れる**：仕組み・順番・時間の変化・比率・器具の位置関係など、文章と表だけでは伝わりにくい箇所があれば図にする（`diagram-master` エージェントを使ってよい）。目安は1記事1〜2枚、無理に入れない
   - 図本体は `src/components/diagrams/<PascalName>.tsx`（インラインSVG・`viewBox` ＋ `w-full h-auto`・スマホ幅340pxで文字11px以上）、記事では `DiagramFigure`（title / label / caption）で囲む
   - 図の数字も単一ソースのルールに従う。共通モジュールや記事内の配列から props で渡し、図の中に新しい数字を直書きしない
   - 既存の例：effect-timeline / muscle-soreness / rest / split-routine / training-order / diet-rebound-muscle / pullup-progression / power-rack / big3-balance
7. 本文を書き終えたら、コミット前に `.claude/agents/` の **`article-reviewer` → `proofreader`** の順でチェックし、指摘を反映する（週次の自動実行でも省略しない）
   - `article-reviewer` の「必ず直す」は全部反映。「要確認」の数字は共通モジュール（`strengthStandards.ts` など）や一次出典で確かめられなければ削るか弱める
   - 指摘を反映するときも、数字は共通モジュールから引く方針を崩さない。筆者プロフィールに新しい経歴を足さない

記事の書き味は既存に合わせる: 検索クエリをそのまま拾うtitle、「全国平均◯kg」のような根拠のない数字は否定して基準を示す、筆者の実数字を混ぜる、表で現在地が分かるようにする。

## Search Console を見て対策を立てる

`docs/seo-workflow.md` が手順の正本。`.claude/agents/seo-analyst.md`（SEO担当エージェント）も
そこを読みに来るだけにしてある。

- `npm run seo:fetch` で取得し、`npm run seo:report` で「あと一歩のクエリ」
  「順位のわりにクリックされていないページ」などを一覧にする
- 認証情報が無くても、GSC の画面からエクスポートした CSV を `.gsc/csv/` に置けば
  `seo:report` だけで動く
- **`.gsc/` は git 管理外**。認証情報も取得データもコミットしない
- `scripts/` の3ファイル（`gsc-fetch.mjs` / `seo-report.mjs` / `seo-config.mjs`）は
  サイトに依存せず、姉妹サービス（サクメシ・サクサプ）と同一。サクトレ固有の設定は
  **`seo.config.mjs`** の1枚だけ。記事を足したらそこの `keywords` にも足す
- 記事一覧は `src/app/column/` のディレクトリから読む（sitemap.ts と同じ方針）。
  title / description は各記事の `pageMetadata()` から取る（検索結果に出るのはこれ）
- 未着手の候補は `docs/column-backlog.md` の未チェック項目を読む
- レポートの「打ち手」には、上の「このサイトのゴール」の実測（効くのは順位とCTR、
  新記事は競合の混雑度で決める）を反映してある
- GSC の画面操作は Chrome拡張で、プロパティ一覧 → URL検査バーから入る（検査URLを直接開くと失敗する）
- インデックス登録リクエストで「割り当て超過」が出たら再試行せず、残りURLをメモリに「インデックス登録待ち」として記録して次へ進む
- GSC データを比較するときは、メモリ内の GSC チェックファイルを日付順に並べて最新を基準にする（MEMORY.md の索引だけに頼らない）

## Bing（流入の最大の入口）

**Search Console は Google の数字しか出さない。** 2026-11-28 に GA4 で流入元を見たら、
過去28日271セッションのうち **bing 151（56%）・google 46（17%）** だった。
`/rm-calculator` は Google では43位台でほぼ0なのに、Bing からは一番人が来ている。
施策の効果を見るときは GSC だけで判定せず、GA4 の「セッションの参照元」と Bing Webmaster Tools も見る。

- IndexNow で Bing に更新を知らせる。キーは `public/4d4bd46a0c28805899a32147c301d3b9.txt`
  （公開して使う前提の値で、秘密ではない。ファイル名と中身を変えない）
- 本番に反映されたあとに `npm run indexnow -- /column/<slug>` を実行する（複数可・`--dry-run` で送らずに中身だけ表示）。
  記事を足したとき・本文を変えたときが対象。全ページを送り直すときは `--all`（sitemap.xml を読む）。
  毎回全ページを送らない

## 収益導線（値はハードコードされている）

- Amazonアソシエイトタグ: `sakutore-22`（サクトレ専用のトラッキングID。2026-12-12 に `kahko5458-22` から切り替え。`kahko5458-22` はアカウントの既定IDで他の媒体と共用のため、サクトレの成果を切り分けられなかった。レポートは「トラッキングID別」で `sakutore-22` を見る）
- Amazonアソシエイトの規約で必須の一文は `src/lib/gear.ts` の `AMAZON_ASSOCIATE_STATEMENT`。フッターとプライバシーポリシーに表示している。文言を変えない・消さない
- `RizapCta` を置いた新しいページは、公開後に A8 の「広告掲載URL管理」へURLを提出する（ログインが要るのでユーザー作業）
- RIZAP A8: `https://px.a8.net/svt/ejp?a8mat=2NIA6D+5B4CWQ+3D3Q+62MDE`
- AdSense: `ca-pub-2851344861391489`（`public/ads.txt`）
- GA4: `G-WC8YJD4GF3`（`NEXT_PUBLIC_GA_ID`）

## 環境変数

`.env.local`（gitignore済み・クラウド環境には存在しない）:

- `ANTHROPIC_API_KEY` … `/api/generate` と `/api/chat` が使う。**未設定だとメニュー生成の実挙動は確認できない**（記事・静的ページ・ツールの作業には不要）
- `NEXT_PUBLIC_GA_ID`
- `NEXT_PUBLIC_SAKUMESHI_URL`

Vercel側にも同じものを設定してある。

SEOレポート用（どちらも任意・`npm run seo:fetch` だけが使う。本番のビルドには不要）:

- `GSC_SERVICE_ACCOUNT_JSON` … Search Console API 用サービスアカウントの鍵 JSON（または その base64）
- `GSC_SITE_URL` … 対象プロパティ。未設定なら `seo.config.mjs` の `https://sakutore.jp/`

## noindex の方針

外部リンク集（`/videos/*`）とUIのみで読み物の実体がないページ（`/chat`, `/result`）は `pageMetadata({ noindex: true })`。
**サイトマップにも載せない**（`sitemap.ts` の静的リストに入れない）。申告と実態を一致させること。

`/big3-result`（BIG3レベル診断の結果をXでシェアするための受け皿。結果ごとにURLが無限にできる）も同じ扱い。
判定は `src/lib/big3Diagnosis.ts` の `diagnoseBig3()` 1つで、`/weight-checker` の診断欄・`/big3-result`・カード画像 `/api/og/big3` が全部これを呼ぶ。
シェアは GA4 の `big3_share` イベント（method: x / copy）で数える。

## コミット

- メッセージは日本語、`feat:` / `fix:` プレフィックス（例: `feat: スクワット平均の記事を追加しBIG3クラスタを3本に拡張`）
