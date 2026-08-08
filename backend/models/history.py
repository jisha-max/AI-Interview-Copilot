from database.db import db


class InterviewHistory(db.Model):

    __tablename__ = "interview_history"

    id = db.Column(db.Integer, primary_key=True)

    user_id = db.Column(
        db.Integer,
        db.ForeignKey("users.id"),
        nullable=False
    )

    skill = db.Column(
        db.String(100),
        nullable=False
    )

    difficulty = db.Column(
        db.String(50),
        nullable=False
    )

    score = db.Column(
        db.Float,
        nullable=False
    )

    performance = db.Column(
        db.String(50)
    )

    summary = db.Column(
        db.Text
    )

    strengths = db.Column(
        db.Text
    )

    improvements = db.Column(
        db.Text
    )

    feedback = db.Column(
        db.Text,
        nullable=False
    )

    interview_date = db.Column(
        db.DateTime,
        server_default=db.func.now()
    )