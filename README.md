# 팬텀하이브: 그랜드 오더 (Phantomhive: Grand Order)

《흑집사》(토보소 야나) 비공식 팬게임입니다. 시엘 팬텀하이브와 세바스찬 미카엘리스 가운데 한 명을 골라 덱을 만들며 원작 순서를 따라 여덟 막을 나아가는 덱빌딩 로그라이크 웹게임입니다.

- 원작: 토보소 야나 《흑집사》. 이 게임은 원작자·출판사와 관계없는 비상업 팬 창작물입니다.
- 게임 속 이야기 대사는 창작 대사이며, 원작 대사를 넣는 칸(`dist/data.js`의 `STORY_SOURCE`)이 따로 있습니다.

## 실행

빌드 과정이 없습니다. `dist` 폴더를 정적 서버로 열면 됩니다.

```bash
python3 -m http.server 8080 --directory dist
# 브라우저에서 http://localhost:8080 열기
```

GitHub Pages로 열려면 저장소의 `dist` 폴더를 배포 대상으로 지정합니다(Settings → Pages → GitHub Actions 또는 `dist`를 루트로 옮긴 브랜치).

## 배경 음악

저작권 때문에 배경 음악은 저장소에 들어 있지 않습니다. 음악 없이도 게임은 정상으로 진행됩니다. 직접 쓰려면 다음 이름으로 넣습니다.

- `dist/art/bgm.mp3` — 전투·게임 중 음악
- `dist/art/menu.mp3` — 타이틀·메뉴 음악

## 글꼴

- 로고 글꼴은 Saol Display(외부 웹폰트)를 먼저 쓰고, 불러오지 못하면 Playfair Display(`dist/art/playfair-*.woff2`, SIL Open Font License 1.1, `dist/art/playfair-license.txt`)를 씁니다. Saol Display는 유료 상업 서체이므로 쓰려면 라이선스를 확인하십시오.

## 개발

- 개발 문서: `CLAUDE.md`, `ROADMAP.md`, `PLAYTEST.md`, `tests/README.md`
- 자동 검사: `node verify.cjs` (Node.js 18 이상)
- 기존 저장은 브라우저 localStorage의 `nocturne.` 키에서 읽습니다. 1.96부터 백업을 불러오면 새 영역에 데이터를 모두 기록한 뒤 `pgo.active`를 교체합니다. 공간이 부족하면 기존 저장이 유지됩니다.
- 설정의 ‘화면과 진행’에서 큰 글자와 저사양 모드를 켤 수 있습니다. 저사양 모드는 전투 연출을 초당 30회로 제한하고 입자 수와 효과 해상도를 낮춥니다.
