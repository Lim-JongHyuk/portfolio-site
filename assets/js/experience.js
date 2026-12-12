(() => {
  "use strict";

  const koreaDate = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit"
  });
  const periods = Array.from(document.querySelectorAll("[data-employment-period]"), element => {
    const [start, end] = element.querySelectorAll("time");
    return { start: start.dateTime, end: end?.dateTime };
  }).sort((a, b) => a.start.localeCompare(b.start));

  function completedMonths(start, end) {
    const [startYear, startMonth, startDay] = start.split("-").map(Number);
    const [endYear, endMonth, endDay] = end.split("-").map(Number);
    return (endYear - startYear) * 12 + endMonth - startMonth - Number(endDay < startDay);
  }

  function updateExperience() {
    const now = new Date();
    const today = koreaDate.format(now);
    const spans = [];
    for (const period of periods) {
      if (period.start > today) break;
      const end = period.end && period.end < today ? period.end : today;
      const previous = spans.at(-1);
      // A contract conversion on the same day continues the existing employment.
      if (previous && period.start <= previous.end) {
        if (end > previous.end) previous.end = end;
      } else {
        spans.push({ start: period.start, end });
      }
    }
    const months = spans.reduce((sum, span) => sum + completedMonths(span.start, span.end), 0);
    for (const total of document.querySelectorAll("[data-experience-total]")) {
      total.textContent = `${Math.floor(months / 12)}년 ${months % 12}개월`;
    }
    const date = document.querySelector("[data-experience-date]");
    date.dateTime = today;
    date.textContent = today.replaceAll("-", ".");

    const nextMidnight = Date.parse(today + "T00:00:00+09:00") + 86400000;
    window.setTimeout(updateExperience, Math.max(1, nextMidnight - now.getTime()));
  }

  updateExperience();
})();
