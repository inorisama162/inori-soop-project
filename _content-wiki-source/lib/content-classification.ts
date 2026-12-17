import { inferGames } from "./tag-utils";

const subcultureGames = new Set(["이환", "명조", "명일방주: 엔드필드", "트릭컬 리바이브", "블루 아카이브", "오버필드"]);

export function inferContentGroups(title: string): string[] {
  const groups = new Set<string>();
  const games = inferGames(title);
  if (/ASMR|3dio/i.test(title)) groups.add("ASMR");
  if (title.split(/\s*(?:\+|\||;)\s*/).some((part) =>
    /풀트|모캡|모션\s*캡처|촉각슈트/.test(part) && !/티저|예고|후기|같이보기/.test(part)
  )) groups.add("풀트·모캡·VR");
  if (/스코프/.test(title)) groups.add("스코프 시리즈");
  if (/스코프|시청자\s*(?:퀴즈|어워드)|노리고사|노리캐치|주루마블|(?:독서|오타쿠)\s*설명회|존댓말\s*라디오/.test(title)) {
    groups.add("모든 자체 컨텐츠");
  }
  if (games.some((game) => subcultureGames.has(game))) groups.add("기타 서브컬쳐");
  if (/합방|\bw\./i.test(title)) {
    groups.add(/지하돌|지하아이돌/.test(title)
      ? games.length > 0 || /게임/.test(title) ? "지하돌 게임 합방" : "지하돌 합방"
      : "외부 합방");
  }
  return [...groups];
}
