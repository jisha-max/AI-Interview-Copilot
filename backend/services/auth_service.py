from models.user import User
from database.db import db
from flask_bcrypt import Bcrypt
from flask_jwt_extended import create_access_token
bcrypt = Bcrypt()


def register_user(full_name, email, password):
    # Check if email already exists
    existing_user = User.query.filter_by(email=email).first()

    if existing_user:
        return {"message": "Email already exists"}, 400

    # Hash the password
    hashed_password = bcrypt.generate_password_hash(password).decode("utf-8")

    # Create user object
    user = User(
        full_name=full_name,
        email=email,
        password=hashed_password
    )

    # Save to database
    db.session.add(user)
    db.session.commit()

    return {"message": "User registered successfully"}, 201
def login_user(email, password):

    # Check whether user exists
    user = User.query.filter_by(email=email).first()

    if not user:
        return {"message": "Invalid Email"}, 401

    # Verify password
    if not bcrypt.check_password_hash(user.password, password):
        return {"message": "Invalid Password"}, 401

    # Generate JWT Token
    access_token = create_access_token(identity=str(user.id))

    return {
        "message": "Login Successful",
        "token": access_token,
        "user": {
            "id": user.id,
            "full_name": user.full_name,
            "email": user.email
        }
    }, 200