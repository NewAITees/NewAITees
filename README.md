# NewAITees

![メインビジュアル的な画像のイメージ](./assets/images/247-958349849-0-12.jpg)

AIアートやプログラミング、ゲーム配信など、多彩な活動を集約した私の個人プロジェクトです。  
アートギャラリーを眺めたり、配信先リンクを通じて一緒に遊んだり、自由に楽しんでください。

各情報はGithub Pagesでも公開中です
[トップページ](https://newaitees.github.io/NewAITees/)

> **[English Version is here](README_EN.md)**

**[Buy me a coffee](https://www.paypal.com/ncp/payment/DL5N46C4CBFKY)**

---

## ギャラリー

### 過去作品例
<div align="center">
  <img src="./assets/gallery/abstract_image/1-349826620-1-2-12-pyramid foodvisor and abstract and gradient.png" alt="abstract work" width="30%" />
  <img src="./assets/gallery/botanical/15-652812947-4-12.png" alt="botanical work" width="30%" />
  <img src="./assets/gallery/bottled_image/27-78418751-3-16.png" alt="bottled images" width="30%" />
  <img src="./assets/gallery/horror/25-1281319717-3-8.png" alt="horror work" width="30%" />
  <img src="./assets/gallery/joke/1-2122497130-2-8.png" alt="joke work" width="30%" />
  <img src="./assets/gallery/monochrome/0-1420753085-45-8-12-nosferatu and warewolf.png" alt="monochrome work" width="30%" />
</div>

Github Pagesで現在ギャラリーを公開中です
[Gallery](https://newaitees.github.io/NewAITees/gallery.html)

---

## プロジェクト
AIエージェント、クリエイティブツール、ゲームなど、公式ツールの延長線上にない独自の実装に力を入れています。

- [workflow-engine](https://github.com/NewAITees/workflow-engine) — GitHub自体をメッセージキューにした、3エージェント構成の自律開発エンジン
- [ManzAI_Studio](https://github.com/NewAITees/ManzAI_Studio) — 漫才の台本生成とLive2Dアバター、音声合成を組み合わせた創作エンターテインメント
- [GhostKeeper](https://github.com/NewAITees/GhostKeeper) — ローカルLLMがゲームマスターを務めるクトゥルフ神話TRPGアプリ
- [distribution_visualization](https://github.com/NewAITees/distribution_visualization) — 3D物理演算で確率分布の振る舞いを可視化する数学・教育テーマのプロジェクト
- [game_terrarium](https://github.com/NewAITees/game_terrarium) — 複数のAIエージェントが自律的に生活する様子を眺める放置観戦型のシミュレーション実験
- EventInbox — 未確認のイベントを画面に残し続けるデスクトップ通知アプリ(開発中、GitHub未公開)

詳細はポートフォリオサイトの[プロジェクトセクション](https://newaitees.github.io/NewAITees/#projects)もご覧ください。

## ソフトウェア
実験プロジェクトだけでなく、実際に販売しているソフトウェアもあります。

- **Endless BGM Player** — Stable Audioを使ってPC上でBGMを無限に生成し続けるWindows向けデスクトップアプリ
  [BOOTH](https://booth.pm/ja/items/9056776) / [itch.io](https://newaitees.itch.io)
- **NewAITees — AI Game Assets** — TRPG・VTT向けのファンタジーモンスター/背景/アイテムのトークン素材パック(無料サンプルあり)
  [itch.io](https://newaitees.itch.io)

## 配信活動
現在Twitchにて、AITuberや生成AI、AICodingといった活動を配信しています。
登録していただければ、AI画像を一枚プレゼントします。

[Twitch](https://twitch.tv/japaneseotakuprogrammer)

---

## SNS & 連絡先

- **Twitch**: [@JapaneseOtakuProgrammer](https://www.twitch.tv/japaneseotakuprogrammer)  
- **Instagram**: [@NewAITees](https://www.instagram.com/new_ai_tees/)  
- **BOOTH**: [New AI Tees](https://booth.pm/ja/items/9056776)  
- **itch.io**: [NewAITees — AI Game Assets](https://newaitees.itch.io)  
- **Email**: NewAITees@gmail.com  

ご意見やご感想、コラボのご相談など、お気軽にご連絡ください。

---

## 開発者向け情報

> こちらはあくまで簡単にまとめたものです。詳しい要件は [PRD](./docs/PRD.md) を参照してください。

- **ローカルで閲覧する場合**  
  ```bash
git clone https://github.com/yourusername/NewAITees.git
cd NewAITees

node gallery-generator.js

npx http-server . # など、お好みのローカルサーバを利用
  ```
- **多言語対応**  
  `navigator.language`を参考に自動判定し、切り替えUIを設置する予定です。  
- **フィルタリング機能**  
  JSでカテゴリを切り替え、DOM要素の表示・非表示を制御する実装を計画しています。

---

© 2025 NewAITees. All rights reserved.  
作品の再利用・再配布などはご相談をお願いいたします。
