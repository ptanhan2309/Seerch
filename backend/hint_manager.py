
import sqlite3
from pathlib import Path

# Database được lưu ngay trong thư mục server
DB_PATH = Path(__file__).resolve().parent / "seerch.db"

MAX_HINTS = 3


def get_connection():
    conn = sqlite3.connect(DB_PATH, timeout=10)
    conn.row_factory = sqlite3.Row
    return conn


def initialize_database():
    """Tạo bảng quản lý lượt gợi ý nếu chưa tồn tại."""
    with get_connection() as conn:
        conn.execute("""
            CREATE TABLE IF NOT EXISTS game_sessions (
                run_id TEXT PRIMARY KEY,
                hints_used INTEGER NOT NULL DEFAULT 0,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        """)


def get_session(run_id: str):
    """Lấy thông tin phiên chơi, tự tạo nếu chưa tồn tại."""
    with get_connection() as conn:
        conn.execute(
            """
            INSERT OR IGNORE INTO game_sessions (run_id)
            VALUES (?)
            """,
            (run_id,)
        )

        row = conn.execute(
            """
            SELECT run_id, hints_used
            FROM game_sessions
            WHERE run_id = ?
            """,
            (run_id,)
        ).fetchone()

        return {
            "run_id": row["run_id"],
            "hints_used": row["hints_used"],
            "hints_remaining": MAX_HINTS - row["hints_used"],
        }


def consume_hint(run_id: str):
    """
    Trừ một lượt gợi ý nếu người chơi vẫn còn lượt.
    Trả về True nếu trừ thành công, False nếu đã hết.
    """
    with get_connection() as conn:
        conn.execute(
            "INSERT OR IGNORE INTO game_sessions (run_id) VALUES (?)",
            (run_id,)
        )

        cursor = conn.execute(
            """
            UPDATE game_sessions
            SET hints_used = hints_used + 1
            WHERE run_id = ?
              AND hints_used < ?
            """,
            (run_id, MAX_HINTS)
        )

        return cursor.rowcount == 1


def get_hint_status(run_id: str):
    """Lấy số lượt gợi ý còn lại."""
    session = get_session(run_id)

    return {
        "hints_used": session["hints_used"],
        "hints_remaining": session["hints_remaining"],
        "max_hints": MAX_HINTS,
    }


# Khởi tạo database khi module được import
initialize_database()
