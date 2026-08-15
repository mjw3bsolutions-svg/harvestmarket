import { hours } from "@/data/site-content";

const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

function getEasternParts(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(date);

  const weekday = parts.find((part) => part.type === "weekday")?.value ?? "Monday";
  const hour = parts.find((part) => part.type === "hour")?.value ?? "00";
  const minute = parts.find((part) => part.type === "minute")?.value ?? "00";
  const normalizedHour = hour === "24" ? "00" : hour;

  return {
    weekday,
    minutes: Number(normalizedHour) * 60 + Number(minute),
  };
}

function toMinutes(time: string) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

export function getOpenStatus(date = new Date()) {
  const { weekday, minutes } = getEasternParts(date);
  const today = hours.find((entry) => entry.day === weekday) ?? hours[0];

  if (!today.open || !today.close) {
    return {
      isOpen: false,
      label: "Closed today",
      detail: "We reopen Tuesday at 10am",
      todayLabel: today.label,
      weekday,
    };
  }

  const openAt = toMinutes(today.open);
  const closeAt = toMinutes(today.close);
  const isOpen = minutes >= openAt && minutes < closeAt;

  if (isOpen) {
    return {
      isOpen: true,
      label: "Open now",
      detail: `Closes at ${today.label.split("–")[1]?.trim() ?? today.label}`,
      todayLabel: today.label,
      weekday,
    };
  }

  if (minutes < openAt) {
    return {
      isOpen: false,
      label: "Opens later today",
      detail: `Opens at ${today.label.split("–")[0]?.trim() ?? "10am"}`,
      todayLabel: today.label,
      weekday,
    };
  }

  const todayIndex = DAY_NAMES.indexOf(weekday as (typeof DAY_NAMES)[number]);
  for (let offset = 1; offset <= 7; offset += 1) {
    const nextDay = DAY_NAMES[(todayIndex + offset) % 7];
    const next = hours.find((entry) => entry.day === nextDay);
    if (next?.open) {
      return {
        isOpen: false,
        label: "Closed now",
        detail: `Opens ${next.day} at ${next.label.split("–")[0]?.trim() ?? "10am"}`,
        todayLabel: today.label,
        weekday,
      };
    }
  }

  return {
    isOpen: false,
    label: "Closed now",
    detail: today.label,
    todayLabel: today.label,
    weekday,
  };
}
