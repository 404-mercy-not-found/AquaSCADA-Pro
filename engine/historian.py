import aiosqlite
from pathlib import Path

DB = Path(__file__).resolve().parent.parent / "data" / "plant.db"

async def init_db():
    DB.parent.mkdir(parents=True, exist_ok=True)

    async with aiosqlite.connect(DB) as db:
        await db.execute("""
            CREATE TABLE IF NOT EXISTS readings (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                timestamp REAL NOT NULL,
                flow REAL,
                ph REAL,
                raw_level REAL,
                feed_level REAL,
                clear_level REAL,
                turbidity REAL,
                clear_turbidity REAL,
                chlorine REAL,
                pressure REAL,
                efficiency REAL
            )
        """)
        await db.execute("""
            CREATE INDEX IF NOT EXISTS idx_timestamp
            ON readings(timestamp)
        """)
        await db.commit()

async def save_reading(d):
    async with aiosqlite.connect(DB) as db:
        await db.execute("""
            INSERT INTO readings (
                timestamp, flow, ph,
                raw_level, feed_level, clear_level,
                turbidity, clear_turbidity,
                chlorine, pressure, efficiency
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            d["timestamp"], d["flow"], d["ph"],
            d["raw_level"], d["feed_level"],
            d["clear_level"], d["turbidity"],
            d["clear_turbidity"], d["chlorine"],
            d["pressure"], d["efficiency"]
        ))
        await db.commit()
