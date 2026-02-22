"""Run this once to create the first admin user."""
import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app.database import SessionLocal, Base, engine
from app.models import User,Organization
from app.auth import hash_password

Base.metadata.create_all(bind=engine)

db = SessionLocal()

name = input("Admin name: ").strip()
email = input("Admin email: ").strip()
password = input("Admin password (min 8 chars): ").strip()

if len(password) < 8:
    print("Password too short!")
    sys.exit(1)

existing = db.query(User).filter(User.email == email).first()
if existing:
    print(f"User {email} already exists!")
    sys.exit(1)
org_name = input("Organization name: ").strip()

# Reuse organization if it already exists
org = db.query(Organization).filter(
    Organization.name == org_name
).first()

# Otherwise create one
if not org:
    org = Organization(
        name=org_name,
    )
    db.add(org)
    db.commit()
    db.refresh(org)

user = User(
    name=name,
    email=email,
    password_hash=hash_password(password),
    role="admin",
    org_id=org.id
)
db.add(user)
db.commit()
print(f"\n✅ Admin user '{name}' ({email}) created successfully!")
db.close()
