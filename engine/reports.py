import aiosqlite
from fastapi import APIRouter, Query
from engine.historian import DB

router = APIRouter()

@router.get("/api/history")
async def history(
    limit: int = Query(100, ge=1, le=1000)
):
    async with aiosqlite.connect(DB) as db:
        db.row_factory = aiosqlite.Row

        async with db.execute("""
            SELECT * FROM readings
            ORDER BY id DESC
            LIMIT ?
        """, (limit,)) as cursor:
            rows = await cursor.fetchall()

    return {
        "source": "SIMULATION",
        "count": len(rows),
        "readings": [dict(row) for row in rows]
    }
