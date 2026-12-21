from dataclasses import dataclass
from datetime import datetime, timezone
from typing import Protocol

@dataclass
class NewsItem:
    title: str
    source: str
    published_at: datetime
    currencies: tuple[str, ...] = ()
    impact: str = "UNKNOWN"
    verified: bool = False
    url: str | None = None

class NewsProvider(Protocol):
    def fetch(self) -> list[NewsItem]: ...

def assess_news_freshness(items: list[NewsItem], max_age_minutes: int = 90) -> dict:
    now = datetime.now(timezone.utc)
    fresh = []
    stale = []
    for item in items:
        published = item.published_at
        if published.tzinfo is None:
            published = published.replace(tzinfo=timezone.utc)
        age = (now - published).total_seconds() / 60
        (fresh if 0 <= age <= max_age_minutes else stale).append(item)
    return {"fresh": fresh, "stale": stale, "usable": bool(fresh)}
