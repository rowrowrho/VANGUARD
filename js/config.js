/* ============================================================
   VANGUARD 公式サイト｜更新するのは、このファイルだけでOK
   ・まだ決まっていない項目は "" （空）のままにする
     → 空の項目はサイトに表示されません
   ============================================================ */
window.VANGUARD = {

  /* 出演応募フォームの「回答用」URL
     使えるのは https://forms.gle/… か https://docs.google.com/forms/d/e/…/viewform だけ
     編集用URLを入れても、サイトには出ず「公開準備中」のままになります */
  formUrl: "https://docs.google.com/forms/d/e/1FAIpQLScPqACxZpLX0xm6qNAAPEPxzO2kRHs86nC26xskMIqD4m_BZg/viewform",

  /* 公式XのURL。空なら表示しない */
  xUrl: "",

  /* 公演情報。新しい公演は { … }, を1つ足す
     日付(date)が過ぎた公演は、自動で「これまでの公演」に移ります

     書き方の見本（この部分はサイトに出ません）
     {
       title: "公演名",
       when: "",              // 日付が未確定のときの表示（例：○年○月頃）
       date: "YYYY-MM-DD",    // 確定したら入れる
       status: "開催決定",
       venue: "会場名",
       time: "開場 00:00／開演 00:00",
       price: "料金",
       performers: ["出演者名", "出演者名"],
       ticketUrl: "https://…",
       note: "ひとこと"
     },
  */
  events: [
    {
      title: "初回公演",
      when: "",
      date: "2027-03-07",
      status: "開催予定",
      venue: "",
      time: "",
      price: "",
      performers: [],
      ticketUrl: "",
      note: "会場・時間・料金は、決まりしだいこのページでお知らせします。"
    }
  ]
};
