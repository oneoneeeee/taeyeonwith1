// TAENG BEHIND：泰妍官方頻道每次回歸的 MV、錄音、封面拍攝幕後（完整版）。每支一行：
//   s = 專輯（分頁名稱，新的專輯放最前面）
//   t = 原始標題（去掉 emoji）、id = YouTube 影片代碼（網址 watch?v= 後面那串）
//   b = 一句自己寫的中文介紹（不確定就寫通用描述）
//   《Unspecial》回歸後，新的幕後完整版加一個「Unspecial」分頁放最前面。
const BEHIND = [
  {s:"Unspecial", t:"Unspecial #4", id:"M1DG9c8hnXk", b:"正規四輯《Unspecial》封面拍攝幕後。"},
  {s:"Unspecial", t:"Unspecial #3", id:"UJJifRm3NjA", b:"〈Hear Me Out〉錄音幕後。"},
  {s:"Unspecial", t:"Unspecial #2", id:"K2yu7p9PFkA", b:"〈Only Lover〉錄音幕後。"},
  {s:"Unspecial", t:"Unspecial #1", id:"4k_DKGCyR7E", b:"正規四輯《Unspecial》錄音幕後。"},
  {s:"Panorama", t:"'Panorama : The Best of TAEYEON' MV Behind", id:"s6tW9VW_F_M", b:"精選輯《Panorama》MV 拍攝幕後。"},
  {s:"Panorama", t:"'인사 (Panorama)' Recording Behind", id:"PCHrhd5wf-g", b:"〈인사 (Panorama)〉錄音幕後。"},
  {s:"Panorama", t:"'Panorama : The Best of TAEYEON' Jacket Shooting Behind", id:"KUj9RsOZJ7c", b:"精選輯封面拍攝幕後。"},
  {s:"Letter To Myself", t:"Letter To Myself MV/Jacket Shooting Behind", id:"PtlUZRrtFxg", b:"《Letter To Myself》MV 與封面拍攝幕後。"},
  {s:"Letter To Myself", t:"Letter To Myself Recording Behind", id:"2xC1JrQWDfQ", b:"《Letter To Myself》錄音幕後。"},
  {s:"Letter To Myself", t:"Letter To Myself Live Clip Behind", id:"4NxD6K1KLfE", b:"《Letter To Myself》Live Clip 拍攝幕後。"},
  {s:"Heaven", t:"'Heaven' MV & Jacket Behind", id:"v_hZ2XbZROg", b:"〈Heaven〉MV 與封面拍攝幕後。"},
  {s:"Heaven", t:"'Heaven' Recording Behind The Scenes", id:"SpfgmaIPGHM", b:"〈Heaven〉錄音幕後。"},
  {s:"Heaven", t:"'Heaven' Dance Practice Behind", id:"tav5uUoemAc", b:"〈Heaven〉舞蹈練習幕後。"},
  {s:"To. X", t:"'To. X' MV Behind", id:"yQNlki70Iu8", b:"〈To. X〉MV 拍攝幕後。"},
  {s:"To. X", t:"'To. X' Jacket Behind", id:"o30q3IjMkL0", b:"《To. X》封面拍攝幕後。"},
  {s:"To. X", t:"'To. X' Recording Behind The Scenes", id:"5XpxoHj0UyE", b:"〈To. X〉錄音幕後。"},
  {s:"To. X", t:"'Melt Away' Recording Behind The Scenes", id:"Sv5-nLslvE8", b:"收錄曲〈Melt Away〉錄音幕後。"},
  {s:"To. X", t:"'악몽 (Nightmare) + All For Nothing' Recording Behind The Scenes", id:"vSp7bv-WAgc", b:"收錄曲〈악몽〉與〈All For Nothing〉錄音幕後。"},
  {s:"To. X", t:"'Burn It Down + Fabulous' Recording Behind The Scenes", id:"dYlfdFxyRjg", b:"收錄曲〈Burn It Down〉與〈Fabulous〉錄音幕後。"},
  {s:"To. X", t:"'To. X' Live Clip Behind The Scenes", id:"JL8AKRTnbCA", b:"《To. X》Live Clip 拍攝幕後。"},
];
