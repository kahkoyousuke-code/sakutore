import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "筋トレコラム - サクトレ",
  description:
    "筋トレ初心者から中級者に向けたコラム記事。トレーニングの基礎知識、栄養、休息、ストレッチなど、筋トレに役立つ情報をわかりやすく解説します。",
  path: "/column",
  type: "website",
});

const categories = [
  {
    name: "🔰 はじめての筋トレ",
    articles: [
      {
        href: "/column/beginner-guide",
        title: "筋トレ初心者が最初にやるべき5つのこと",
        description:
          "目標設定、正しいフォーム、大きな筋肉から鍛えるコツなど、初心者が押さえるべきポイントを解説します。",
      },
      {
        href: "/column/effect-timeline",
        title: "筋トレの効果はいつから出る？1ヶ月・3ヶ月・6ヶ月の変化の目安",
        description:
          "1ヶ月で増える筋肉0.5kgを腕の太さに換算するとわずか3mm。変化が出る順番を時系列の早見表で整理し、効果の測り方まで解説します。",
      },
      {
        href: "/column/gym-beginner",
        title: "ジム初心者が最初にやるべきマシン5選",
        description:
          "レッグプレス・ラットプルダウンなど初心者向けマシンの使い方とNG行動をわかりやすく紹介します。",
      },
      {
        href: "/column/personal-gym-cost",
        title: "パーソナルジムの費用相場｜普通のジムと比べて高いのか",
        description:
          "パーソナルジム・24時間ジム・公営ジムなどの費用を比較表で整理。指導にお金を払う価値はあるのか、15年自力で通った筆者が正直に考えます。",
      },
      {
        href: "/column/over40",
        title: "40代からの筋トレ入門",
        description:
          "40代から始めるメリット、無理のない始め方、年齢を考慮した注意点をわかりやすく解説します。",
      },
      {
        href: "/column/motivation",
        title: "筋トレのモチベーション維持法",
        description:
          "続けるためのコツ、SMARTな目標設定の方法、停滞期の乗り越え方を具体的に解説します。",
      },
      {
        href: "/column/10years",
        title: "10年筋トレを続けてわかったこと",
        description:
          "10年継続することで得られる体の変化・メンタルの変化・続けてよかったことを詳しく解説します。",
      },
    ],
  },
  {
    name: "👩 女性向け・ダイエット",
    articles: [
      {
        href: "/column/women-muscle-slim",
        title: "女性が筋トレしても「太くならない」理由を解説",
        description:
          "筋トレで体が大きくなるという誤解を解消し、女性こそ筋トレすべき理由をホルモンの違いやデータをもとに解説します。",
      },
      {
        href: "/column/muscle-vs-cardio-women",
        title: "脂肪燃焼に筋トレが有酸素運動より効果的な理由",
        description:
          "ランニングより筋トレの方が長期的に痩せやすい理由を、基礎代謝とアフターバーン効果から解説します。",
      },
      {
        href: "/column/women-training-timing",
        title: "女性が筋トレで痩せやすい時間帯と頻度",
        description:
          "脂肪燃焼効果が高まる時間帯、週の最適な頻度、忙しい人でも続けられるスケジュールを紹介します。",
      },
      {
        href: "/column/diet-rebound-muscle",
        title: "食事制限だけでリバウンドする理由と筋トレの関係",
        description:
          "食事制限だけでは筋肉が落ちてリバウンドしやすくなる仕組みと、筋トレを組み合わせるべき理由を解説します。",
      },
      {
        href: "/column/women-40s-training",
        title: "40代女性が筋トレで痩せにくい理由と対策",
        description:
          "40代以降のホルモン変化・基礎代謝低下の仕組みと、それに合わせた効果的なトレーニング・食事法を解説します。",
      },
      {
        href: "/column/metabolism",
        title: "筋トレで痩せる仕組みを解説",
        description:
          "基礎代謝・筋肉量・アフターバーン効果など、筋トレがダイエットに効く理由を有酸素運動と比較しながら解説します。",
      },
    ],
  },
  {
    name: "🍗 栄養・食事",
    articles: [
      {
        href: "/column/protein",
        title: "筋トレに必要なタンパク質の量と摂り方",
        description:
          "体重あたりの必要量、高タンパク食材、効果的な摂取タイミングなど、栄養面から筋トレをサポートします。",
      },
      {
        href: "/column/protein-guide",
        title: "プロテインの選び方ガイド",
        description:
          "ホエイ・カゼイン・ソイの違い、飲むタイミング、目的別のおすすめ選び方を解説します。",
      },
      {
        href: "/column/alcohol",
        title: "筋トレとお酒の付き合い方",
        description:
          "アルコールが筋肉に与える影響、飲んでもOKなタイミング、お酒好きでも成果を出すコツを紹介します。",
      },
    ],
  },
  {
    name: "😴 頻度・休息・コンディション",
    articles: [
      {
        href: "/column/muscle-soreness",
        title: "筋肉痛でも筋トレしていい？判断の基準と部位別の回復時間",
        description:
          "答えは「痛む部位はやらない、別の部位はやっていい」。痛み方別の判断表と、ピークが24〜48時間後に来る経過表、部位別の回復時間の目安を一覧にしました。",
      },
      {
        href: "/column/everyday-training",
        title: "筋トレは毎日やってもいい？成立する条件とやめたほうがいい人",
        description:
          "同じ部位を毎日はダメ、部位を分ければ毎日でも可。毎日やる場合の週の組み方と、今日やっていいかを判定する5つのチェックを載せました。",
      },
      {
        href: "/column/frequency",
        title: "週に何回筋トレすればいい？最適な頻度を解説",
        description:
          "初心者・中級者・上級者のレベル別に最適なトレーニング頻度と分割法の考え方を紹介します。",
      },
      {
        href: "/column/split-routine",
        title: "筋トレ分割法の早見表｜週2・3・4回それぞれの組み方",
        description:
          "週の回数別に最適な分割法（全身法・上下2分割・PPL）を早見表で解説。部位別の回復時間と、初心者がやりがちな分割の失敗例も紹介します。",
      },
      {
        href: "/column/training-order",
        title: "筋トレの順番｜種目の順番と、有酸素はどっちが先か",
        description:
          "大きい種目から、重いものから、有酸素は後。1回の流れを表にして、部位ごとの種目の並べ方と腹筋をいつやるかまで解説します。",
      },
      {
        href: "/column/rest",
        title: "筋肉を育てる休息の重要性",
        description:
          "超回復のメカニズム、オーバートレーニングのリスク、効果的な休息の取り方を解説します。",
      },
      {
        href: "/column/sleep",
        title: "筋トレと睡眠の関係",
        description:
          "成長ホルモンと睡眠の仕組み、理想の睡眠時間、睡眠の質を高めるための実践的なコツを紹介します。",
      },
      {
        href: "/column/stretch",
        title: "筋トレ前後のストレッチの効果とやり方",
        description:
          "動的ストレッチと静的ストレッチの使い分け、具体的なメニューを紹介します。",
      },
    ],
  },
  {
    name: "📊 重量・強度の目安",
    articles: [
      {
        href: "/column/big3-total",
        title: "BIG3合計◯kgはどのレベル？体重別の早見表（250〜700kg）",
        description:
          "同じ合計400kgでも、体重60kgなら上級者・体重100kgなら初心者です。合計250〜700kgが体重別に何レベルかの逆引き表と、次のレベルまであと何kgかを載せました。",
      },
      {
        href: "/column/big3-balance",
        title: "BIG3のバランス診断｜ベンチ1に対しスクワット1.5・デッド2.0",
        description:
          "3種目を横に並べると弱点が分かります。ベンチ100kgならスクワット150kg・デッド200kgが釣り合う位置。比率から外れた種目の見つけ方と、合計を伸ばす順番つき。",
      },
      {
        href: "/column/strength-standards",
        title: "BIG3の平均・重量目安一覧｜体重の何倍が普通？",
        description:
          "ベンチプレス・スクワット・デッドリフトの目安を体重別・レベル別の一覧表で解説。筆者自身の実重量（60kg→120/120/160kg）と、目安表とのズレも公開します。",
      },
      {
        href: "/column/bench-press-average",
        title: "ベンチプレスの平均は何kg？体重別・トレ歴別の目安一覧",
        description:
          "「全国平均◯kg」に根拠はありません。体重別・男女別・トレ歴別の目安と、今の重量から1RMを出す換算表で自分の現在地を確認できます。",
      },
      {
        href: "/column/squat-average",
        title: "スクワットの平均は何kg？体重別・トレ歴別の目安一覧",
        description:
          "深さやマシンの違いで数字は30kg以上変わります。比べる基準を揃えたうえで、体重別・男女別の目安と1RM換算表で現在地を確認できます。",
      },
      {
        href: "/column/squat-weight-level",
        title: "スクワット◯kgはすごい？体重別のレベル早見表（60〜200kg）",
        description:
          "140kgがすごいかは体重で変わります。体重60kgなら上級者、100kgなら初心者。60〜200kgが体重別に何レベルかを逆引きできる早見表です。",
      },
      {
        href: "/column/deadlift-average",
        title: "デッドリフトの平均は何kg？体重別・トレ歴別の目安一覧",
        description:
          "中級者ラインは体重の2倍。スモウ・トラップバー・プレートの直径で数字が変わる問題を整理したうえで、体重別・男女別の目安と1RM換算表を載せています。",
      },
      {
        href: "/column/deadlift-weight-level",
        title: "デッドリフト◯kgはすごい？重量と回数で分かるレベル判定表",
        description:
          "100kgがすごいかは体重で決まります。60〜250kgのレベル判定表と、「90kgを5回」のような回数込みの記録から何レベルかを出す表つき。",
      },
      {
        href: "/column/lifting-belt",
        title: "トレーニングベルトはいつから必要？何kgから使うかを体重別に",
        description:
          "スクワット・デッドリフトで体重の1.5倍を超えたあたりが目安。体重別の表と、ベンチでは何を先にそろえるか、ナイロンと革の選び方、締め方まで。",
      },
      {
        href: "/column/deadlift-grip",
        title: "デッドリフトで握力が足りない・持たないときの対処｜握り方3種類とパワーグリップ",
        description:
          "背中より先に手が離れるなら握力で止まっています。安全な見分け方、順手・オルタネイト・フックの3つの握り方とパワーグリップの向き不向き、パワーリフティングの大会に出る人の注意点。",
      },
      {
        href: "/column/big3-accessory",
        title: "BIG3の補助種目の選び方｜ベンチプレス・スクワット・デッドリフトが止まる場所別",
        description:
          "補助種目は「どこで止まるか」で選びます。止まる場所ごとの補助種目の表と、何種目・何セット足すか、まだ補助種目が要らない時期の見分け方。",
      },
      {
        href: "/column/sets-and-reps",
        title: "5×5・3×10の重量はどう決める？1RM別の早見表とセット数・回数の選び方",
        description:
          "重量を伸ばすなら5×5、体を大きくするなら3×10。1RMから重さが分かる早見表と、全セットできたら上げる重量の上げ方。",
      },
      {
        href: "/column/power-rack",
        title: "パワーラックの使い方｜セーフティバーの高さの決め方とマナー",
        description:
          "スクワットとベンチプレスのセーフティバーの高さの決め方、潰れたときの逃げ方、カラーの付け方とジムのマナー。",
      },
      {
        href: "/column/sauna-bath",
        title: "筋トレ後のサウナ・お風呂はいい？入るタイミングと水風呂・アイスバスの注意点",
        description:
          "サウナとお風呂は筋トレの後、水分をとってから。筋トレ前のサウナをすすめない理由と、筋トレ直後の水風呂・アイスバスで気をつけたいこと。",
      },
      {
        href: "/column/dumbbell-curl",
        title: "ダンベルカールは何kg？体重別・男女別の重さの目安｜ハンマーカール・インクラインも",
        description:
          "反動なしで10回できる重さを、体重別・男女別に早見表で。3×8・3×10で組むときの重さ、ハンマーカールやインクラインカールとの違い、重すぎるときのサイン。",
      },
      {
        href: "/column/rest-interval",
        title: "筋トレのインターバルは何分？セット間の休憩時間の目安｜目的別・5×5・3×10の早見表",
        description:
          "セット間の休憩を、目的別（筋力・筋肥大・持久力）と5×5・3×8・3×10の型別に表で。休憩が短すぎるときのサインと、時間がない日の詰め方。",
      },
      {
        href: "/column/big3-progress",
        title: "筋トレ1年でベンチプレスは何kg？BIG3が伸びるペースと、レベルごとに届くまでの期間",
        description:
          "始めてから何年でどのレベルに届くかの早見表と、体重別に1年後・3年後のBIG3の重さ。今のペースが普通かの確かめ方。",
      },
      {
        href: "/column/chest-training",
        title: "胸トレのジムメニューと順番｜胸の日の組み方と、インクラインダンベルプレスの重さ",
        description:
          "胸の上部・全体・下部と種目、胸の日の順番、ベンチプレスで組む重さの出し方、ダンベルプレスの体重別の重さの目安、マシンを使うときのポイント。",
      },
      {
        href: "/column/workout-time",
        title: "筋トレ1回は何分やればいい？30分・45分・60分の組み方と、時間がない日に削る順番",
        description:
          "5×5・3×8・3×10で1種目に何分かかるかの表と、30分・45分・60分の組み方。時間がない日は有酸素、補助種目と腹筋、メインの型の順に削る。",
      },
      {
        href: "/column/warmup-sets",
        title: "アップセットの重量と回数｜ベンチプレス・スクワット・デッドリフトのウォームアップは何kgから？早見表つき",
        description:
          "本番の重さから3段で上げるアップセットの決め方と、本番40〜140kgの早見表。デッドリフトの例外、2種目目以降のアップ、アップで疲れないコツ。",
      },
      {
        href: "/column/back-pain",
        title: "筋トレで腰が痛いときは休む？続けていいかの判断と、デッドリフト・スクワットで腰を痛めないフォームの直し方",
        description:
          "病院へ行くべきサイン、痛む種目だけを外す組み替え表、軽い重さからの戻し方、デッドリフト・スクワットで腰を痛めやすい3つの原因と直し方。",
      },
      {
        href: "/column/leg-training",
        title: "脚トレメニューと順番｜スクワットで組む重さと、ゴブレットスクワットは何kg？",
        description:
          "脚の3つの部分と種目、ジムでの脚の日の順番、スクワットで組む重さの出し方、自宅でできるゴブレットスクワットの体重別の重さの目安。",
      },
      {
        href: "/column/plateau",
        title: "筋トレの停滞期の抜け方｜ベンチプレス・BIG3が伸びないときに確かめる6つの順番",
        description:
          "本当に止まっているかを回数の記録で確かめ、睡眠・食事・頻度、フォーム、追い込める環境とメニューの外側から点検。重さや種目に手を入れるのは最後にする順番。",
      },
      {
        href: "/column/abs-training",
        title: "腹筋を割る筋トレメニュー｜種目の順番と回数、クランチからハンギングレッグレイズまで5段階",
        description:
          "割れて見えるかは体脂肪率、筋トレで作るのは腹筋の厚み。回数を増やすより種目を重くする5段階と、次に進む回数の目安。",
      },
      {
        href: "/column/home-back",
        title: "自宅で背中を鍛える筋トレ｜ワンハンドロウは何kg？体重別の重さと器具なしの種目・回数",
        description:
          "家の中の床で行う背筋、公園の鉄棒の斜め懸垂、ダンベルのワンハンドロウ、懸垂バーの順に、自宅でできる背中の種目と回数。ワンハンドロウの体重別の重さの目安つき。",
      },
      {
        href: "/column/women-big3",
        title: "女性のBIG3平均は何kg？体重別（45〜65kg）の目安早見表",
        description:
          "女性のBIG3に公的な平均の統計はありません。体重45〜65kgの体重別に、初心者・中級者・上級者のベンチプレス・スクワット・デッドリフトの目安を早見表に。",
      },
      {
        href: "/column/shoulder-training",
        title: "ショルダープレス・サイドレイズは何kg？体重別の重さの目安と、肩を大きくする肩トレメニュー",
        description:
          "肩の前は押す種目でもう使われています。肩幅をつくる横と、厚みを出す後ろを優先する組み方と、ショルダープレス・サイドレイズの重さの目安。",
      },
      {
        href: "/column/pushup-pullup-average",
        title: "腕立て伏せ・懸垂は何回できれば普通？レベル別の回数目安一覧",
        description:
          "回数の全国平均は存在しません。フォームの条件を固定したレベル別の目安と、腕立て＝体重の約64%・懸垂＝100%という負荷のバーベル換算つき。",
      },
    ],
  },
  {
    name: "💪 部位別トレーニング",
    articles: [
      {
        href: "/column/chest-home",
        title: "自宅でできる胸トレ完全ガイド",
        description:
          "器具なしの腕立て伏せバリエーションからダンベル種目まで、大胸筋を効果的に鍛える方法を解説します。",
      },
      {
        href: "/column/abs-body-fat",
        title: "腹筋が割れる体脂肪率は何%？男女別の見え方と必要な減量の計算",
        description:
          "腹筋は腹筋運動では割れません。男女別の見え方の目安と、体重70kg・体脂肪率20%の人が12%に届くまでに落とす脂肪の量を計算して出します。",
      },
      {
        href: "/column/dumbbell-weight",
        title: "ダンベルは何kgを買えばいい？体重別・種目別の目安一覧",
        description:
          "必要な重さは種目で3倍以上違います。体重比から計算した男女別・種目別の目安表と、固定式か可変式かの選び方、「胸は腕立てのほうが重い」話まで。",
      },
      {
        href: "/column/dumbbell-press-level",
        title: "ダンベルプレス◯kgはどのレベル？体重別の早見表（10〜50kg）",
        description:
          "片手20kgの意味は体重で変わります。片手10〜50kg（10回基準）の逆引き表と、ベンチプレス何kg相当かの換算つき。片手30kgはベンチ89kg相当です。",
      },
      {
        href: "/column/arm-training",
        title: "腕を太くする筋トレ｜二頭より三頭を優先すべき理由",
        description:
          "上腕の太さの3分の2は三頭筋です。カールばかりでは太くなりません。三頭・二頭の種目一覧と、腕の日を作るべきかの判断まで解説します。",
      },
      {
        href: "/column/hip-training",
        title: "お尻を鍛える筋トレ｜スクワットだけでヒップアップしない理由",
        description:
          "お尻は股関節を伸ばす筋肉。効く種目を動きの種類で分けた一覧表と、スクワットで効かないときの直し方、女性の重量目安つき。",
      },
      {
        href: "/column/pullup-progression",
        title: "懸垂が1回もできない人の練習法｜段階の踏み方とかかる期間",
        description:
          "懸垂は体重の100%を引く種目。ぶら下がり→斜め懸垂→ネガティブと負荷を下げた段階表と、体重別のラットプルダウン目標重量を載せました。",
      },
      {
        href: "/column/back-benefits",
        title: "背中を鍛えるべき3つの理由",
        description:
          "姿勢改善・腰痛予防・見た目の変化。背中の筋肉を鍛えることで得られる効果と具体的な種目を紹介します。",
      },
    ],
  },
];

// "Start here" picks: one entry point per reader type. Titles come from `categories`.
const startHere = [
  { href: "/column/beginner-guide", label: "これから筋トレを始める人" },
  { href: "/column/strength-standards", label: "今の重量がどのレベルか知りたい人" },
  { href: "/column/women-muscle-slim", label: "女性・ダイエット目的の人" },
];

const allArticles = categories.flatMap((category) => category.articles);
const startHereArticles = startHere.map((pick) => {
  const article = allArticles.find((a) => a.href === pick.href);
  if (!article) throw new Error(`startHere: ${pick.href} is not in categories`);
  return { ...pick, title: article.title };
});

export default function ColumnPage() {
  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-8">
      <div className="max-w-md md:max-w-2xl w-full animate-slideUp">
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h1 className="text-xl font-bold text-gray-800 mb-2">
            筋トレコラム
          </h1>
          <p className="text-sm text-gray-500 mb-6">
            筋トレに役立つ知識をわかりやすく解説します。
          </p>

          <section className="bg-orange-50 border border-orange-200 rounded-xl p-4 mb-6">
            <h2 className="text-sm font-bold text-orange-600 mb-3">
              📌 まずはこの3本
            </h2>
            <ol className="space-y-2">
              {startHereArticles.map((article, i) => (
                <li key={article.href}>
                  <Link
                    href={article.href}
                    className="flex gap-3 bg-white rounded-lg p-3 hover:bg-orange-100 transition-colors"
                  >
                    <span className="flex-none w-6 h-6 rounded-full bg-orange-500 text-white text-xs font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                    <span>
                      <span className="block text-xs text-orange-600 mb-0.5">
                        {article.label}
                      </span>
                      <span className="block font-bold text-gray-800 text-sm">
                        {article.title}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>

          <div className="space-y-6">
            {categories.map((category) => (
              <section key={category.name}>
                <h2 className="text-sm font-bold text-orange-500 mb-3">
                  {category.name}
                </h2>
                <div className="space-y-3">
                  {category.articles.map((article) => (
                    <Link
                      key={article.href}
                      href={article.href}
                      className="block border border-gray-100 rounded-xl p-4 hover:bg-gray-50 transition-colors"
                    >
                      <p className="font-bold text-gray-800 text-sm mb-1">
                        {article.title}
                      </p>
                      <p className="text-gray-500 text-xs leading-relaxed">
                        {article.description}
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>

        <div className="text-center space-y-3">
          <Link
            href="/questions"
            className="inline-block w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-2xl transition-all duration-200 hover:shadow-lg"
          >
            さっそくメニューを作る
          </Link>
          <div>
            <Link
              href="/"
              className="text-orange-500 font-bold hover:text-orange-600 transition-colors text-sm"
            >
              トップに戻る
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
